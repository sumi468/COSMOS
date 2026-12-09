import { getLocalization } from "@/lib/localization";
import type { UpcomingEvent } from "@/types/cosmos";
import styles from "./ProgramView.module.css";

export default function AgencyLabel({ agency }: { agency: UpcomingEvent["agency"] }) {
  const { copy } = getLocalization();
  const hasBadge = agency === "NASA" || agency === "JAXA";

  return (
    <span
      className={hasBadge ? styles.agencyLabel : "eyebrow text-cosmos-muted"}
      data-agency={hasBadge ? agency : undefined}
    >
      {copy.agency[agency]}
    </span>
  );
}
