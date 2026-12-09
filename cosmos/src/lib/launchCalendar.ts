import { hasLaunchCountdown } from "@/lib/format";
import type { UpcomingEvent } from "@/types/cosmos";

const DEFAULT_SLOT_MS = 30 * 60 * 1000;

function calendarTimestamp(time: number): string {
  return new Date(time).toISOString().replace(/[-:]|\.\d{3}/g, "");
}

export function launchCalendarTimes(event: UpcomingEvent, now = Date.now()) {
  const start = Date.parse(event.netDate);
  if (!hasLaunchCountdown(event) || !Number.isFinite(start) || start <= now) return null;

  const windowEnd = Date.parse(event.windowEnd ?? "");
  const end = windowEnd > start ? windowEnd : start + DEFAULT_SLOT_MS;
  return { start: calendarTimestamp(start), end: calendarTimestamp(end) };
}

type CalendarTimes = NonNullable<ReturnType<typeof launchCalendarTimes>>;

export function googleLaunchCalendarUrl(event: UpcomingEvent, times: CalendarTimes): string {
  const url = new URL("https://calendar.google.com/calendar/render");
  url.search = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${times.start}/${times.end}`,
    details: `${event.description}\n\n${event.officialUrl}`,
    location: event.location ?? ""
  }).toString();
  return url.href;
}

function escapeCalendarText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/([;,])/g, "\\$1");
}

// iCalendar content lines fold at 75 UTF-8 octets, including the continuation space.
function foldCalendarLine(line: string): string {
  let result = "";
  let bytes = 0;
  for (const character of line) {
    const size = Buffer.byteLength(character);
    if (bytes + size > 75) {
      result += "\r\n ";
      bytes = 1;
    }
    result += character;
    bytes += size;
  }
  return result;
}

export function launchCalendarFile(event: UpcomingEvent, times: CalendarTimes, now = Date.now()): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//COSMOS//Launch Schedule//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@cosmos-rose-ten.vercel.app`,
    `DTSTAMP:${calendarTimestamp(now)}`,
    `DTSTART:${times.start}`,
    `DTEND:${times.end}`,
    `SUMMARY:${escapeCalendarText(event.title)}`,
    `DESCRIPTION:${escapeCalendarText(event.description)}`,
    ...(event.location ? [`LOCATION:${escapeCalendarText(event.location)}`] : []),
    `URL:${new URL(event.officialUrl).href}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ];
  return lines.map(foldCalendarLine).join("\r\n") + "\r\n";
}
