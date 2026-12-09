import { notFound } from "next/navigation";
import Link from "next/link";
import AgencyLabel from "@/components/AgencyLabel";
import PageShell from "@/components/PageShell";
import CountdownTicker from "@/components/CountdownTicker";
import LaunchActions from "@/components/LaunchActions";
import LaunchArtwork from "@/components/LaunchArtwork";
import styles from "@/components/ProgramView.module.css";
import { hasLaunchCountdown, launchDateLabel, launchStatusLabel } from "@/lib/format";
import { getLocalization } from "@/lib/localization";
import { getUpcomingEventById } from "@/lib/launches";

export const revalidate = 900;

export default async function EventDetailPage({ params }: { params: { id: string } }) {
  const event = await getUpcomingEventById(params.id);
  if (!event) notFound();

  const { locale, copy } = getLocalization();
  const countdown = hasLaunchCountdown(event);

  return (
    <PageShell>
      <div className={styles.layout}>
        <Link href="/upcoming" className={styles.backLink}><span aria-hidden="true">←</span> {copy.event.back}</Link>

        <div className={styles.split}>
          <div className={styles.leadCopy}>
            <div className={styles.meta}>
              <AgencyLabel agency={event.agency} />
              <span className="eyebrow text-cosmos-muted">{copy.eventKind[event.kind]}</span>
              <span className={styles.pill + (countdown ? " text-cosmos-teal" : " text-cosmos-muted")}>
                {launchStatusLabel(event.status, locale)}
              </span>
            </div>
            <h1 className={"editorial-title " + styles.leadTitle}>{event.title.replace(" | ", " · ")}</h1>
            <dl className={styles.facts}>
              <div>
                <dt>{copy.event.localDate}</dt>
                <dd className={styles.launchDate}>{launchDateLabel(event, locale)}</dd>
              </div>
              {event.location && (
                <div>
                  <dt>{copy.event.location}</dt>
                  <dd>{event.location}</dd>
                </div>
              )}
            </dl>
            {countdown && (
              <div className={styles.countdown}>
                <p className="eyebrow text-cosmos-muted">{copy.event.countdown}</p>
                <CountdownTicker netDate={event.netDate} />
              </div>
            )}
            <LaunchActions event={event}>
              <a href={event.officialUrl} target="_blank" rel="noopener noreferrer" className="secondary-link">
                {copy.event.agencySchedule(copy.agency[event.agency])} <span className={"action-arrow " + styles.arrow} aria-hidden="true" />
              </a>
            </LaunchActions>
          </div>
          <LaunchArtwork event={event} />
        </div>

        <section className={styles.section + " " + styles.eventOverview}>
          <h2 className={"editorial-title " + styles.overviewTitle}>{copy.event.description}</h2>
          <p className={styles.description}>{event.description}</p>
          <p className={styles.sourceNote}>{copy.upcoming.attribution}</p>
        </section>
      </div>
    </PageShell>
  );
}
