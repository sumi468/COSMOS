import Link from "next/link";
import CountdownTicker from "@/components/CountdownTicker";
import { hasLaunchCountdown, launchDateLabel, launchStatusLabel } from "@/lib/format";
import { getLocalization } from "@/lib/localization";
import type { UpcomingEvent } from "@/types/cosmos";

export default function EventCard({ event }: { event: UpcomingEvent }) {
  const { locale, copy } = getLocalization();
  const hasCountdown = hasLaunchCountdown(event);

  return (
    <Link
      href={`/upcoming/${event.id}`}
      className="motion-card event-card group grid gap-3 rounded-2xl border border-cosmos-line p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-5 sm:p-5"
    >
      <div className="min-w-0">
        <p className="eyebrow text-cosmos-accent">{copy.agency[event.agency]} &middot; {copy.eventKind[event.kind]}</p>
        <h3 className="mt-1.5 font-display text-base font-medium leading-snug transition-colors group-hover:text-cosmos-accent">
          {event.title}
        </h3>
        <p className="mt-1.5 text-sm text-cosmos-muted">{launchDateLabel(event, locale)}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs sm:flex-col sm:items-end">
        <span className={`rounded-full border border-cosmos-line px-2.5 py-1 ${hasCountdown ? "text-cosmos-teal" : "text-cosmos-muted"}`}>
          {launchStatusLabel(event.status, locale)}
        </span>
        {hasCountdown && <CountdownTicker netDate={event.netDate} compact />}
      </div>
    </Link>
  );
}
