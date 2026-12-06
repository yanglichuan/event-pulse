import { useEffect, useState } from 'react';

const TICK_INTERVAL_MS = 1000;

/**
 * Provides a drift-corrected current timestamp (ms) aligned to second boundaries.
 */
export function useNow(): number {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    let intervalId: number | undefined;
    const msUntilNextSecond = TICK_INTERVAL_MS - (Date.now() % TICK_INTERVAL_MS);

    const timeoutId = window.setTimeout(() => {
      setNowMs(Date.now());
      intervalId = window.setInterval(() => {
        setNowMs(Date.now());
      }, TICK_INTERVAL_MS);
    }, msUntilNextSecond);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, []);

  return nowMs;
}
