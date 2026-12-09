import { useEffect, useState } from 'react';

export function useDelayedValue(targetValue, delay = 180, initialValue = 0) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const safeDelay = Math.max(Number(delay) || 0, 0);
    const timerId = setTimeout(() => {
      setValue(targetValue);
    }, safeDelay);

    return () => {
      clearTimeout(timerId);
    };
  }, [targetValue, delay]);

  return value;
}
