import React, { memo } from 'react';
import { useDelayedValue } from '../../hooks/useDelayedValue';

const MacroRingGauge = memo(function MacroRingGauge({
  label,
  percentage,
  color,
  size = 68,
  strokeWidth = 6,
}) {
  const animatedPct = useDelayedValue(percentage, 180, 0);
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const dashLength = (animatedPct / 100) * circumference;

  return (
    <div className="macro-ring">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="macro-arc-bg"
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={`${dashLength} ${circumference}`}
          strokeDashoffset={circumference * 0.25}
          strokeLinecap="round"
          className="macro-arc-animated"
        />
      </svg>
      <div className="macro-value">{percentage}%</div>
      <div className="macro-label">{label}</div>
    </div>
  );
});

export default MacroRingGauge;
