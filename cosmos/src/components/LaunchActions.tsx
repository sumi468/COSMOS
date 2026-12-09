import type { ReactNode } from "react";
import LaunchCalendarOptions from "@/components/LaunchCalendarOptions";
import { getLocalization } from "@/lib/localization";
import type { UpcomingEvent } from "@/types/cosmos";
import styles from "./ProgramView.module.css";

const broadcastChannels = {
  NASA: "https://www.nasa.gov/live/",
  JAXA: "https://www.youtube.com/user/jaxachannel"
};

const youtubeHosts = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"]);

export default function LaunchActions({ event, children }: { event: UpcomingEvent; children: ReactNode }) {
  const { locale, copy } = getLocalization();
  const now = Date.now();
  const webcasts = event.webcasts?.filter(({ endTime }) => endTime === undefined || endTime > now) ?? [];
  const webcast = webcasts.find(({ language }) => language === locale) ?? webcasts[0];
  const onYouTube = webcast && youtubeHosts.has(new URL(webcast.url).hostname);
  const agency = event.agency;
  const channel = agency === "NASA" || agency === "JAXA" ? broadcastChannels[agency] : undefined;

  return (
    <div className={styles.launchActions}>
      {webcast && (
        <a href={webcast.url} target="_blank" rel="noopener noreferrer" className="primary-button motion-control">
          <span className={styles.playIcon} aria-hidden="true" />
          {copy.event.watchWebcast}
          {onYouTube && <span className={styles.webcastPlatform}>YouTube</span>}
        </a>
      )}
      <LaunchCalendarOptions event={event} secondary={Boolean(webcast)} />
      <div className={styles.launchLinks}>
        {children}
        {!webcast && channel && (
          <a href={channel} target="_blank" rel="noopener noreferrer" className="secondary-link">
            <span className={styles.playIcon} aria-hidden="true" />
            {agency === "NASA" ? copy.event.nasaLive : copy.event.jaxaChannel}
            {agency === "JAXA" && <span className={styles.webcastPlatform}>YouTube</span>}
            <span className={"action-arrow " + styles.arrow} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
