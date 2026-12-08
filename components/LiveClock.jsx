'use client';
import { useEffect, useState } from 'react';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

/**
 * The time in Delhi, whatever the visitor's own time zone: "DELHI 19:42 IST".
 * The server sends "--:--"; the real time fills in after hydration and keeps
 * up every few seconds. The colon blinks (not for "reduce motion").
 */
export default function LiveClock({ className = '' }) {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 5_000);
    return () => clearInterval(id);
  }, []);

  const [hh, mm] = (time ?? '--:--').split(':');
  return (
    <span className={`live-clock ${className}`}>
      Delhi{' '}
      <time dateTime={time ?? undefined}>
        {hh}
        <span className="live-clock-colon" aria-hidden="true">
          :
        </span>
        {mm}
      </time>{' '}
      IST
    </span>
  );
}
