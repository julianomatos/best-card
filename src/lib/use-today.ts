import { useEffect, useState } from 'react';

function startOfToday(date: Date): Date {
  const today = new Date(date);
  today.setHours(0, 0, 0, 0);
  return today;
}

export function useToday(): Date {
  const [today, setToday] = useState(() => startOfToday(new Date()));

  useEffect(() => {
    let midnightTimer = 0;

    const scheduleMidnightRefresh = () => {
      window.clearTimeout(midnightTimer);
      const now = new Date();
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const delay = Math.max(nextMidnight.getTime() - now.getTime(), 1);

      midnightTimer = window.setTimeout(() => {
        setToday(startOfToday(new Date()));
        scheduleMidnightRefresh();
      }, delay);
    };

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') {
        setToday(startOfToday(new Date()));
        scheduleMidnightRefresh();
      }
    };

    document.addEventListener('visibilitychange', refreshWhenVisible);
    scheduleMidnightRefresh();

    return () => {
      document.removeEventListener('visibilitychange', refreshWhenVisible);
      window.clearTimeout(midnightTimer);
    };
  }, []);

  return today;
}
