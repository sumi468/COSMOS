import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import AgencyLabel from "@/components/AgencyLabel";
import PageShell, { SectionHeading } from "@/components/PageShell";
import LoadingState from "@/components/LoadingState";
import { MissionStatus } from "@/components/MissionCard";
import { MissionMedia } from "@/components/ProgramMedia";
import NewsCard from "@/components/NewsCard";
import styles from "@/components/ProgramView.module.css";
import { getMissionBySlug, localizeMission, MISSIONS } from "@/lib/missions";
import { getAllNews } from "@/lib/news";
import { getLocalization } from "@/lib/localization";

export function generateStaticParams() {
  return MISSIONS.map((mission) => ({ slug: mission.slug }));
}

export default function MissionDetailPage({ params }: { params: { slug: string } }) {
  const profile = getMissionBySlug(params.slug);
  if (!profile) notFound();

  const { locale, copy } = getLocalization();
  const mission = localizeMission(profile, locale);

  return (
    <PageShell>
      <div className={styles.layout}>
        <Link href="/missions" className={styles.backLink}><span aria-hidden="true">←</span> {copy.missions.back}</Link>

        <div className={styles.split}>
          <div className={styles.leadCopy}>
            <div className={styles.meta}>
              <AgencyLabel agency={mission.organization} />
              <MissionStatus status={mission.status} label={copy.missionStatus[mission.status]} />
            </div>
            <h1 className={"editorial-title " + styles.leadTitle}>{mission.name}</h1>
            <p className={styles.description}>{mission.description}</p>
            {mission.target && (
              <dl className={styles.facts}>
                <div>
                  <dt>{copy.common.target}</dt>
                  <dd>{mission.target}</dd>
                </div>
              </dl>
            )}
            <a href={mission.officialUrl} target="_blank" rel="noopener noreferrer" className="primary-button motion-control">
              {copy.missions.officialSite} <span className={"action-arrow " + styles.arrow} aria-hidden="true" />
            </a>
            {mission.latestUpdateNote && <p className={styles.sourceNote}>{mission.latestUpdateNote}</p>}
          </div>
          <MissionMedia mission={profile} locale={locale} priority linkCredit />
        </div>

        <Suspense fallback={<div className={styles.section}><LoadingState compact /></div>}>
          <MissionNews name={profile.name} />
        </Suspense>
      </div>
    </PageShell>
  );
}

async function MissionNews({ name }: { name: string }) {
  const { copy } = getLocalization();
  const news = await getAllNews();
  const nameTokens = name.toLowerCase().split(/\s+/).filter((token) => token.length > 2);
  const relatedNews = news.items
    .filter((item) => nameTokens.some((token) => (item.title + " " + item.summary).toLowerCase().includes(token)))
    .slice(0, 5);

  if (relatedNews.length === 0) return null;

  return (
    <section className={styles.section}>
      <SectionHeading title={copy.missions.relatedNews} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {relatedNews.map((item) => <NewsCard key={item.id} item={item} />)}
      </div>
    </section>
  );
}
