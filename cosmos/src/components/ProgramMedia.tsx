import Image from "next/image";
import type { Locale } from "@/lib/language";
import type { MissionProfile } from "@/lib/missions";
import styles from "./ProgramView.module.css";

type ProgramPhoto = {
  src: string;
  alt: string;
  credit: string;
  sourceUrl?: string;
};

type MediaProps = {
  card?: boolean;
  priority?: boolean;
  linkCredit?: boolean;
};

export default function ProgramMedia({
  photo, orbit, card = false, priority = false, linkCredit = false
}: MediaProps & { photo?: ProgramPhoto; orbit?: string }) {
  if (!photo) {
    return <div aria-hidden="true" className={styles.orbitArt} data-orbit={orbit}><span /></div>;
  }

  return (
    <figure className={styles.picture} data-orbit={orbit}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={card
          ? "(min-width: 1152px) 330px, (min-width: 640px) 350px, calc(100vw - 40px)"
          : "(min-width: 960px) 560px, calc(100vw - 40px)"}
        priority={priority}
        className={styles.pictureImage}
      />
      <figcaption className={styles.photoCredit}>
        {linkCredit && photo.sourceUrl ? (
          <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.credit}</a>
        ) : photo.credit}
      </figcaption>
    </figure>
  );
}

export function MissionMedia({
  mission, locale, ...media
}: MediaProps & { mission: MissionProfile; locale: Locale }) {
  const photo = mission.photo;
  return (
    <ProgramMedia
      photo={photo ? { ...photo, alt: photo.alt[locale] } : undefined}
      orbit={mission.slug}
      {...media}
    />
  );
}
