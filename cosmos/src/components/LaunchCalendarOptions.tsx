import { getLocalization } from "@/lib/localization";
import { googleLaunchCalendarUrl, launchCalendarTimes, outlookLaunchCalendarUrl } from "@/lib/launchCalendar";
import type { UpcomingEvent } from "@/types/cosmos";
import styles from "./ProgramView.module.css";

const providerIcons = {
  google: (
    <>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
      <path d="M8 3.5v4m8-4v4M3.5 10h17M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1" />
    </>
  ),
  apple: (
    <>
      <path d="M13.5 3H6.75A1.75 1.75 0 0 0 5 4.75v14.5C5 20.22 5.78 21 6.75 21h10.5c.97 0 1.75-.78 1.75-1.75V8.5L13.5 3Z" />
      <path d="M13 3.5V9h5.5M12 12v5m-2.5-2.5L12 17l2.5-2.5" />
    </>
  ),
  outlook: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="m3.8 7.4 6.8 5.3a2.25 2.25 0 0 0 2.8 0l6.8-5.3M7 16h3m4 0h3" />
    </>
  )
};

function CalendarChoice({
  provider, href, name, action, download = false
}: { provider: keyof typeof providerIcons; href: string; name: string; action: string; download?: boolean }) {
  return (
    <a
      className={styles.calendarChoice}
      href={href}
      download={download || undefined}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
    >
      <span className={styles.calendarProviderIcon} data-provider={provider} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
          {providerIcons[provider]}
        </svg>
      </span>
      <span className={styles.calendarProviderText}>
        <span>{name}</span>
        <small>{action}</small>
      </span>
      <span className={download ? styles.downloadIcon : styles.arrow} aria-hidden="true">{download && "↓"}</span>
    </a>
  );
}

export default function LaunchCalendarOptions({ event, secondary }: { event: UpcomingEvent; secondary: boolean }) {
  const times = launchCalendarTimes(event);
  if (!times) return null;

  const { copy } = getLocalization();
  const file = `/api/upcoming/${event.id}/calendar`;
  const labels = copy.event;

  return (
    <details className={styles.calendarOptions}>
      <summary className={"motion-control " + (secondary ? styles.calendarButton : "primary-button")}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5" />
        </svg>
        {labels.addToCalendar}
        <span className={styles.calendarChevron} aria-hidden="true" />
      </summary>
      <div className={styles.calendarPanel}>
        <ul>
          <li className={styles.calendarRow}>
            <CalendarChoice provider="google" name={labels.googleCalendar} action={labels.calendarWebAction} href={googleLaunchCalendarUrl(event, times)} />
          </li>
          <li className={styles.calendarRow}>
            <CalendarChoice provider="apple" name={labels.appleCalendar} action={labels.calendarFileAction} href={file} download />
          </li>
          <li className={styles.calendarRow}>
            <CalendarChoice provider="outlook" name="Outlook" action={labels.calendarWebAction} href={outlookLaunchCalendarUrl(event, times)} />
            <a className={styles.outlookDownload} href={file} download aria-label={labels.outlookCalendarFile} title={labels.outlookCalendarFile}>
              <span className={styles.downloadIcon} aria-hidden="true">↓</span>
            </a>
          </li>
        </ul>
        <p>{labels.calendarNote}</p>
      </div>
    </details>
  );
}
