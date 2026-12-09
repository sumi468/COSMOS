import Link from "next/link";
import AgencyLabel from "@/components/AgencyLabel";
import CountdownTicker from "@/components/CountdownTicker";
import { hasLaunchCountdown, launchDateLabel, launchStatusLabel } from "@/lib/format";
import { getLocalization } from "@/lib/localization";
import type { UpcomingEvent } from "@/types/cosmos";
import styles from "./ProgramView.module.css";

export default function EventCard({ event, timeline = false }: { event: UpcomingEvent; timeline?: boolean }) {
  const { locale, copy } = getLocalization();
  const hasCountdown = hasLaunchCountdown(event);
  const date = launchDateLabel(event, locale);
  const dateStyle = timeline ? styles.timelineDate : "mt-1.5 text-sm text-cosmos-muted";
  const layout = timeline
    ? styles.timelineCard
    : "grid gap-3 rounded-2xl border border-cosmos-line p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-5 sm:p-5";

  return (
    <Link href={"/upcoming/" + event.id} className={"motion-card event-card group " + layout}>
      {timeline && <p className={dateStyle}>{date}</p>}
      <div className="min-w-0">
        {timeline ? (
          <div className={styles.meta}>
            <AgencyLabel agency={event.agency} />
            <span className="eyebrow text-cosmos-muted">{copy.eventKind[event.kind]}</span>
          </div>
        ) : (
          <p className="eyebrow text-cosmos-accent">{copy.agency[event.agency]} &middot; {copy.eventKind[event.kind]}</p>
        )}
        <h3 className="mt-1.5 break-words font-display text-base font-medium leading-snug transition-colors group-hover:text-cosmos-accent">
          {event.title}
        </h3>
        {!timeline && <p className={dateStyle}>{date}</p>}
      </div>
      <div className={timeline ? styles.timelineStatus : "flex flex-wrap items-center gap-2 text-xs sm:flex-col sm:items-end"}>
        <span className={styles.pill + (hasCountdown ? " text-cosmos-teal" : " text-cosmos-muted")}>
          {launchStatusLabel(event.status, locale)}
        </span>
        {hasCountdown && <CountdownTicker netDate={event.netDate} compact />}
        {timeline && <span className={"action-arrow " + styles.arrow + " " + styles.timelineArrow} aria-hidden="true" />}
      </div>
    </Link>
  );
}
