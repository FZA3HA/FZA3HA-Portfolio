import { useEffect, useState } from 'react';

const pad = (value: number) => String(value).padStart(2, '0');

/** Real local time, 12-hour readout (AM/PM), updated every second. */
export function Clock({ className = 'nav-clock mono' }: { className?: string }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours24 = now.getHours();
  const hours = hours24 % 12 || 12;
  const label = `${pad(hours)}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${hours24 < 12 ? 'AM' : 'PM'}`;

  return (
    <span className={className} aria-hidden="true">
      {label}
    </span>
  );
}
