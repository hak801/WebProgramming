import { useCallback, useEffect, useRef, useState } from 'react';

export function useAutoResetFlag(duration = 400) {
  const [active, setActive] = useState(false);
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const trigger = useCallback(() => {
    clearTimer();
    setActive(true);
    timerRef.current = setTimeout(() => {
      setActive(false);
      timerRef.current = null;
    }, Math.max(Number(duration) || 0, 0));
  }, [clearTimer, duration]);

  useEffect(() => clearTimer, [clearTimer]);

  return [active, trigger, clearTimer];
}
