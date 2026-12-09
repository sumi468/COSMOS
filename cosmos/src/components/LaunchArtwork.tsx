import ProgramMedia from "@/components/ProgramMedia";
import { getLocalization } from "@/lib/localization";
import type { UpcomingEvent } from "@/types/cosmos";

export default function LaunchArtwork({ event }: { event?: UpcomingEvent }) {
  const { locale, copy } = getLocalization();
  const vehicleImage = event?.imageUrl;
  const photo = typeof vehicleImage === "string" && vehicleImage.startsWith("https://thespacedevs-prod.nyc3.digitaloceanspaces.com/")
    ? {
      src: vehicleImage,
      alt: "",
      credit: copy.event.vehicleImage + " · The Space Devs"
    }
    : {
      src: "/profiles/artemis-liftoff.webp",
      alt: locale === "ja" ? "夜空に向けて打ち上がるアルテミスI。" : "Artemis I lifting off into the night sky.",
      credit: copy.event.archivePhoto + " · NASA / Joel Kowsky",
      sourceUrl: "https://images.nasa.gov/details/NHQ202211160031"
    };

  return <ProgramMedia photo={photo} priority linkCredit />;
}
