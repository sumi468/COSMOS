"use client";

import { useEffect, useState } from "react";
import { countdownTo } from "@/lib/format";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./ProgramView.module.css";

const READOUT_UNITS = ["days", "hours", "minutes", "seconds"] as const;

export default function CountdownTicker({ netDate, compact = false }: { netDate: string; compact?: boolean }) {
  const { copy } = useLanguage();
  const { units } = copy.countdown;
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const target = Date.parse(netDate);
    const initial = new Date();
    setNow(initial);
    if (initial.getTime() >= target) return;

    const interval = setInterval(() => {
      const current = new Date();
      setNow(current);
      if (current.getTime() >= target) clearInterval(interval);
    }, compact ? 60_000 : 1000);
    return () => clearInterval(interval);
  }, [compact, netDate]);

  const countdown = now ? countdownTo(netDate, now) : null;
  if (countdown?.isPast) {
    return <span className="font-mono tabular-nums text-cosmos-muted">{copy.countdown.inProgress}</span>;
  }

  if (compact) {
    if (!countdown) return <span className="font-mono tabular-nums text-cosmos-teal">T&minus;&hellip;</span>;

    const { days, hours, minutes } = countdown;
    return (
      <span className="font-mono tabular-nums text-cosmos-teal">
        T&minus;{days > 0
          ? days + units.days + " " + String(hours).padStart(2, "0") + units.hours
          : hours + units.hours + " " + String(minutes).padStart(2, "0") + units.minutes}
      </span>
    );
  }

  return (
    <div className={styles.readout} role="timer">
      {READOUT_UNITS.map((unit) => (
        <span className={styles.readoutCell} key={unit}>
          <strong>{countdown ? String(countdown[unit]).padStart(2, "0") : "––"}</strong>
          <span>{units[unit]}</span>
        </span>
      ))}
    </div>
  );
}
