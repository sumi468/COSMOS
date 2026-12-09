import Link from "next/link";
import AgencyLabel from "@/components/AgencyLabel";
import { MissionMedia } from "@/components/ProgramMedia";
import { getLocalization } from "@/lib/localization";
import { localizeMission, type MissionProfile } from "@/lib/missions";
import type { Mission } from "@/types/cosmos";
import styles from "./ProgramView.module.css";

const STATUS_STYLES: Record<Mission["status"], string> = {
  Active: "text-cosmos-teal",
  Upcoming: "text-cosmos-accent",
  Extended: "text-cosmos-warning",
  Completed: "text-cosmos-muted"
};

export function MissionStatus({ status, label }: { status: Mission["status"]; label: string }) {
  return <span className={styles.pill + " " + STATUS_STYLES[status]}>{label}</span>;
}

export default function MissionCard({
  mission, variant = "compact"
}: { mission: MissionProfile; variant?: "compact" | "gallery" | "feature" }) {
  const { locale, copy } = getLocalization();
  const { name, description, target, status } = localizeMission(mission, locale);
  const href = "/missions/" + mission.slug;
  const statusLabel = copy.missionStatus[status];
  const agency = copy.agency[mission.organization];

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className="motion-card mission-card group flex flex-col justify-between gap-4 rounded-2xl border border-cosmos-line p-5 sm:p-6"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="eyebrow text-cosmos-muted">{agency}</span>
            <MissionStatus status={status} label={statusLabel} />
          </div>
          <h3 className="mt-3 font-display text-xl font-medium leading-snug text-cosmos-ink transition-colors group-hover:text-cosmos-accent">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-cosmos-muted line-clamp-3">{description}</p>
        </div>
        {target && (
          <p className="border-t border-cosmos-line pt-3 text-xs text-cosmos-muted">
            {copy.common.target} &middot; <span className="text-cosmos-ink">{target}</span>
          </p>
        )}
      </Link>
    );
  }

  const featured = variant === "feature";
  const Heading = featured ? "h2" : "h3";
  const titleId = "mission-" + mission.slug;

  return (
    <Link
      href={href}
      aria-labelledby={titleId}
      className={"motion-card " + (featured ? styles.split : styles.missionTile)}
    >
      <div className={featured ? styles.leadCopy : styles.tileCopy}>
        {featured && <p className={styles.kicker}>{copy.missions.spotlight}</p>}
        <div className={styles.meta}>
          <AgencyLabel agency={mission.organization} />
          <MissionStatus status={status} label={statusLabel} />
        </div>
        <Heading id={titleId} className={featured ? "editorial-title " + styles.leadTitle : styles.tileTitle}>{name}</Heading>
        <p className={styles.description}>{description}</p>
        <div className={styles.tileFooter}>
          {target && <span>{copy.common.target} <strong>{target}</strong></span>}
          <span className={styles.detailsLink}>
            {featured && copy.missions.profile}
            <span className={"action-arrow " + styles.arrow} aria-hidden="true" />
          </span>
        </div>
      </div>
      <MissionMedia mission={mission} locale={locale} card={!featured} priority={featured} />
    </Link>
  );
}
