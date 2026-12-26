import { useEffect, useState } from 'react';

// keeps the screen on while the component is shown; returns whether the browser refused
export function useWakeLock(): { isRefused: boolean } {
  const [isRefused, setIsRefused] = useState(false);

  useEffect(() => {
    let lock: WakeLockSentinel | null = null;
    let isActive = true;

    // the browser drops the lock whenever the page is hidden, so it is asked for again on return
    const request = async () => {
      if (document.visibilityState !== 'visible') {
        return;
      }
      try {
        const granted = await navigator.wakeLock.request('screen');
        if (!isActive) {
          await granted.release();
          return;
        }
        lock = granted;
        setIsRefused(false);
      } catch {
        // not supported, or refused, e.g. in low power mode; losing sight of the page also ends here
        if (isActive && document.visibilityState === 'visible') {
          setIsRefused(true);
        }
      }
    };

    void request();
    document.addEventListener('visibilitychange', request);
    return () => {
      isActive = false;
      document.removeEventListener('visibilitychange', request);
      void lock?.release();
    };
  }, []);

  return { isRefused };
}
