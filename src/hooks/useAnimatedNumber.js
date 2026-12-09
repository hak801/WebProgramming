import { useEffect, useRef, useState } from 'react';

export function useAnimatedNumber(targetValue, duration = 1200) {
  const [displayValue, setDisplayValue] = useState(0);
  const currentValueRef = useRef(0);

  useEffect(() => {
    let startTimestamp = null;
    let rafId = null;
    const fromValue = currentValueRef.current;
    const toValue = Number(targetValue) || 0;
    const safeDuration = Math.max(Number(duration) || 0, 1);

    const step = (timestamp) => {
      if (startTimestamp === null) {
        startTimestamp = timestamp;
      }
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / safeDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(fromValue + (toValue - fromValue) * eased);

      currentValueRef.current = nextValue;
      setDisplayValue(nextValue);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [targetValue, duration]);

  return displayValue;
}
