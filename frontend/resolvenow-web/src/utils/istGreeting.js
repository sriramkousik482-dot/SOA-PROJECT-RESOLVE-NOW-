import { useState, useEffect } from 'react';

const IST_TIMEZONE = 'Asia/Kolkata';

/**
 * Returns the 24-hour hour (0-23) for the given Date in Indian Standard Time (IST).
 */
export function getIstHour(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    hour: 'numeric',
    hour12: false,
  }).formatToParts(date);

  const hourValue = parts.find((p) => p.type === 'hour')?.value ?? '0';
  return Number(hourValue) % 24;
}

/**
 * Returns 'Good Morning', 'Good Afternoon', or 'Good Evening' based on IST hour.
 */
export function getIstGreeting(date = new Date()) {
  const hour = getIstHour(date);
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

/**
 * Formats the current time in IST (e.g., "10:18 AM").
 */
export function getIstFormattedTime(date = new Date()) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
    .format(date)
    .toUpperCase();
}

/**
 * React hook returning the live IST greeting and formatted IST time, updated every 30s.
 */
export function useIstGreeting() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return {
    greeting: getIstGreeting(now),
    istTime: getIstFormattedTime(now),
  };
}
