import { useCallback, useState } from 'react';

export function useTilt3D(maxDeg = 6) {
  const [tiltStyle, setTiltStyle] = useState({
    transform: 'perspective(800px) rotateX(0deg) rotateY(0deg)',
    transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
  });

  const handleMouseMove = useCallback(
    (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      setTiltStyle({
        transform: `perspective(800px) rotateX(${(-dy * maxDeg).toFixed(2)}deg) rotateY(${(
          dx * maxDeg
        ).toFixed(2)}deg) translateY(-6px) scale(1.015)`,
        transition: 'transform 0.12s ease-out',
      });
    },
    [maxDeg]
  );

  const handleMouseLeave = useCallback(() => {
    setTiltStyle({
      transform: 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
      transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
    });
  }, []);

  return { tiltStyle, handleMouseMove, handleMouseLeave };
}
