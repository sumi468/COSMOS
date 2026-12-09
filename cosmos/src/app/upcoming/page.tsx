import { Suspense } from "react";
import Link from "next/link";
import AgencyLabel from "@/components/AgencyLabel";
import LoadingState from "@/components/LoadingState";
import PageShell, { SectionHeading } from "@/components/PageShell";
import CountdownTicker from "@/components/CountdownTicker";
import EventCard from "@/components/EventCard";
import LaunchActions from "@/components/LaunchActions";
import LaunchArtwork from "@/components/LaunchArtwork";
import UpdatedBadge from "@/components/UpdatedBadge";
import { SourceErrorNotice } from "@/components/EmptyState";
import styles from "@/components/ProgramView.module.css";
import { hasLaunchCountdown, launchDateLabel, launchStatusLabel } from "@/lib/format";
import { getUpcomingEvents } from "@/lib/launches";
import { getLocalization } from "@/lib/localization";
import type { UpcomingEvent } from "@/types/cosmos";

export const revalidate = 900;
export function generateMetadata() {
  return { title: getLocalization().copy.nav.upcoming };
}

export default function UpcomingPage() {
  const { copy } = getLocalization();

  return (
    <PageShell>
      <div className={styles.layout}>
        <SectionHeading as="h1" title={copy.upcoming.title} />
        <Suspense fallback={<div className={styles.scheduleLoading}><LoadingState /></div>}>
          <UpcomingSchedule />
        </Suspense>
      </div>
    </PageShell>
  );
}

async function UpcomingSchedule() {
  const { locale, copy } = getLocalization();
  const { items, updatedAt, stale, errors } = await getUpcomingEvents();
  const now = Date.now();
  const next = items.find((event) =>
    event.kind === "Launch" && Date.parse(event.netDate) > now &&
    launchDateLabel(event, locale) !== copy.event.dateUnconfirmed
  );
  const timeline = items.filter((event) => event.id !== next?.id);

  return (
    <>
      {items.length > 0 && (
        <div className={styles.scheduleMeta}>
          <UpdatedBadge updatedAt={updatedAt} stale={stale} />
          <SourceErrorNotice errors={errors} />
        </div>
      )}
      {next && <NextLaunch event={next} />}
      {items.length === 0 && (
        <section className={styles.split}>
          <div className={styles.leadCopy}>
            <h2 className={"editorial-title " + styles.leadTitle}>
              {errors.length ? copy.home.eventsUnavailable : copy.upcoming.noLaunches}
            </h2>
            <p className={styles.description}>{copy.upcoming.checkSchedules}</p>
            <a href="https://www.nasa.gov/events/" className="primary-button motion-control">
              {copy.upcoming.nasaSchedule} <span className={"action-arrow " + styles.arrow} aria-hidden="true" />
            </a>
          </div>
          <LaunchArtwork />
        </section>
      )}
      {timeline.length > 0 && (
        <section className={next ? styles.section : undefined}>
          <SectionHeading title={copy.upcoming.schedule} />
          <ol className={styles.timeline}>
            {timeline.map((event) => <li key={event.id}><EventCard event={event} timeline /></li>)}
          </ol>
        </section>
      )}
      <p className={styles.sourceNote}>
        {copy.upcoming.attribution} {items.some((event) => event.datePrecision === "MIN") && copy.upcoming.localDates}
      </p>
    </>
  );
}

function NextLaunch({ event }: { event: UpcomingEvent }) {
  const { locale, copy } = getLocalization();
  const countdown = hasLaunchCountdown(event);

  return (
    <section className={styles.split} aria-labelledby="next-launch">
      <div className={styles.leadCopy}>
        <p className={styles.kicker}>{copy.upcoming.next}</p>
        <div className={styles.meta}>
          <AgencyLabel agency={event.agency} />
          <span className="eyebrow text-cosmos-muted">{copy.eventKind[event.kind]}</span>
          <span className={styles.pill + (countdown ? " text-cosmos-teal" : " text-cosmos-muted")}>
            {launchStatusLabel(event.status, locale)}
          </span>
        </div>
        <h2 id="next-launch" className={"editorial-title " + styles.leadTitle}>{event.title.replace(" | ", " · ")}</h2>
        <p className={styles.launchDate}>{launchDateLabel(event, locale)}</p>
        {countdown && <LaunchCountdown netDate={event.netDate} label={copy.event.countdown} />}
        <LaunchActions event={event}>
          <Link href={"/upcoming/" + event.id} className="secondary-link">
            {copy.upcoming.viewEvent} <span className={"action-arrow " + styles.arrow} aria-hidden="true" />
          </Link>
        </LaunchActions>
      </div>
      <LaunchArtwork />
    </section>
  );
}

function LaunchCountdown({ netDate, label }: { netDate: string; label: string }) {
  return (
    <div className={styles.countdown}>
      <p className="eyebrow text-cosmos-muted">{label}</p>
      <CountdownTicker netDate={netDate} />
    </div>
  );
}
