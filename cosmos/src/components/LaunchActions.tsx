import type { ReactNode } from "react";
import { getLocalization } from "@/lib/localization";
import { googleLaunchCalendarUrl, launchCalendarTimes } from "@/lib/launchCalendar";
import type { UpcomingEvent } from "@/types/cosmos";
import styles from "./ProgramView.module.css";

const broadcastChannels = {
  NASA: "https://www.nasa.gov/live/",
  JAXA: "https://www.youtube.com/user/jaxachannel"
};

export default function LaunchActions({ event, children }: { event: UpcomingEvent; children: ReactNode }) {
  const { locale, copy } = getLocalization();
  const now = Date.now();
  const calendar = launchCalendarTimes(event, now);
  const webcasts = event.webcasts?.filter(({ endTime }) => endTime === undefined || endTime > now) ?? [];
  const webcast = webcasts.find(({ language }) => language === locale) ?? webcasts[0];
  const agency = event.agency;
  const channel = agency === "NASA" || agency === "JAXA" ? broadcastChannels[agency] : undefined;

  return (
    <div className={styles.launchActions}>
      {webcast && (
        <a href={webcast.url} target="_blank" rel="noopener noreferrer" className="primary-button motion-control">
          <span className={styles.playIcon} aria-hidden="true" />
          {copy.event.watchWebcast}
        </a>
      )}
      {calendar && (
        <details className={styles.calendarOptions}>
          <summary className={"motion-control " + (webcast ? styles.calendarButton : "primary-button")}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5" />
            </svg>
            {copy.event.addToCalendar}
            <span className={styles.calendarChevron} aria-hidden="true" />
          </summary>
          <div className={styles.calendarPanel}>
            <a href={googleLaunchCalendarUrl(event, calendar)} target="_blank" rel="noopener noreferrer">
              {copy.event.googleCalendar}<span className={styles.arrow} aria-hidden="true" />
            </a>
            <a href={`/api/upcoming/${event.id}/calendar`} download>
              {copy.event.calendarFile}<span className={styles.downloadIcon} aria-hidden="true">↓</span>
            </a>
            <p>{copy.event.calendarNote}</p>
          </div>
        </details>
      )}
      <div className={styles.launchLinks}>
        {children}
        {!webcast && channel && (
          <a href={channel} target="_blank" rel="noopener noreferrer" className="secondary-link">
            {agency === "NASA" ? copy.event.nasaLive : copy.event.jaxaChannel}
            <span className={"action-arrow " + styles.arrow} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
