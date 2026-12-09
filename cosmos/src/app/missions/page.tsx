import PageShell, { SectionHeading } from "@/components/PageShell";
import MissionCard from "@/components/MissionCard";
import styles from "@/components/ProgramView.module.css";
import { MISSIONS } from "@/lib/missions";
import { getLocalization } from "@/lib/localization";

const [featured, ...catalogue] = MISSIONS;
const nasaAndPartners = catalogue.filter((mission) => mission.organization !== "JAXA");
const jaxa = catalogue.filter((mission) => mission.organization === "JAXA");
const officialLogoPages = {
  NASA: "https://www.nasa.gov/nasa-brand-center/brand-guidelines/#The-NASA-Insignia",
  JAXA: "https://www.jaxa.jp/about/logo_j.html"
};

export function generateMetadata() {
  return { title: getLocalization().copy.nav.missions };
}

export default function MissionsPage() {
  const { copy } = getLocalization();

  function logoLink(agency: keyof typeof officialLogoPages) {
    return (
      <a href={officialLogoPages[agency]} className={styles.agencySourceLink}>
        {copy.missions.officialLogo(agency)}
        <span className={styles.arrow} aria-hidden="true" />
      </a>
    );
  }

  return (
    <PageShell>
      <div className={styles.layout}>
        <SectionHeading as="h1" title={copy.missions.title} />
        <p className={styles.intro}>{copy.missions.description}</p>
        <MissionCard mission={featured} variant="feature" />

        <section className={styles.section}>
          <SectionHeading title={copy.missions.nasaAndPartners} action={logoLink("NASA")} />
          <div className={styles.missionGrid}>
            {nasaAndPartners.map((mission) => <MissionCard key={mission.slug} mission={mission} variant="gallery" />)}
          </div>
        </section>
        <section className={styles.section}>
          <SectionHeading title={copy.missions.jaxa} action={logoLink("JAXA")} />
          <div className={styles.missionGrid + " " + styles.jaxaGrid}>
            {jaxa.map((mission) => <MissionCard key={mission.slug} mission={mission} variant="gallery" />)}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
