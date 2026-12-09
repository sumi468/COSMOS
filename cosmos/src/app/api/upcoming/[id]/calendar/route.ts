import { launchCalendarFile, launchCalendarTimes } from "@/lib/launchCalendar";
import { getUpcomingEventById } from "@/lib/launches";

export const revalidate = 0;

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const event = await getUpcomingEventById(params.id);
  const times = event && launchCalendarTimes(event);
  if (!event || !times) {
    return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  return new Response(launchCalendarFile(event, times), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="cosmos-${event.id}.ics"`,
      "Cache-Control": "no-store"
    }
  });
}
