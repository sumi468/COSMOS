import { hasLaunchCountdown } from "@/lib/format";
import type { UpcomingEvent } from "@/types/cosmos";

const DEFAULT_SLOT_MS = 30 * 60 * 1000;
const COSMOS_ORIGIN = new URL("https://cosmos-rose-ten.vercel.app");

function launchDetailsUrl(event: UpcomingEvent): string {
  return new URL(`/upcoming/${encodeURIComponent(event.id)}`, COSMOS_ORIGIN).href;
}

function utcTimestamp(time: number): string {
  return new Date(time).toISOString().replace(/\.\d{3}Z$/, "Z");
}

function calendarTimestamp(time: number): string {
  return utcTimestamp(time).replace(/[-:]/g, "");
}

export function launchCalendarTimes(event: UpcomingEvent, now = Date.now()) {
  const start = Date.parse(event.netDate);
  if (!hasLaunchCountdown(event) || !Number.isFinite(start) || start <= now) return null;

  const windowEnd = Date.parse(event.windowEnd ?? "");
  const end = windowEnd > start ? windowEnd : start + DEFAULT_SLOT_MS;
  return { start, end };
}

type CalendarTimes = NonNullable<ReturnType<typeof launchCalendarTimes>>;

function eventDetails(event: UpcomingEvent): string {
  return `${event.description}\n\n${launchDetailsUrl(event)}`;
}

export function googleLaunchCalendarUrl(event: UpcomingEvent, times: CalendarTimes): string {
  const url = new URL("https://calendar.google.com/calendar/render");
  url.search = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${calendarTimestamp(times.start)}/${calendarTimestamp(times.end)}`,
    details: eventDetails(event),
    location: event.location ?? ""
  }).toString();
  return url.href;
}

export function outlookLaunchCalendarUrl(event: UpcomingEvent, times: CalendarTimes): string {
  // Outlook renders the body as HTML, so escape the feed text before adding line breaks.
  const body = eventDetails(event)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replace(/\r\n|\r|\n/g, "<br>");
  const url = new URL("https://outlook.live.com/calendar/deeplink/compose");
  url.search = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    startdt: utcTimestamp(times.start),
    enddt: utcTimestamp(times.end),
    subject: event.title,
    body,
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
    `UID:${event.id}@${COSMOS_ORIGIN.hostname}`,
    `DTSTAMP:${calendarTimestamp(now)}`,
    `DTSTART:${calendarTimestamp(times.start)}`,
    `DTEND:${calendarTimestamp(times.end)}`,
    `SUMMARY:${escapeCalendarText(event.title)}`,
    `DESCRIPTION:${escapeCalendarText(eventDetails(event))}`,
    ...(event.location ? [`LOCATION:${escapeCalendarText(event.location)}`] : []),
    `URL:${launchDetailsUrl(event)}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ];
  return lines.map(foldCalendarLine).join("\r\n") + "\r\n";
}
