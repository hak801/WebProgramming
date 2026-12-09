import React, { memo } from 'react';
import { useDelayedValue } from '../../hooks/useDelayedValue';

const NutrientProgressBar = memo(function NutrientProgressBar({
  label,
  percentage,
  gradient,
}) {
  const widthPct = useDelayedValue(percentage, 240, 0);

  return (
    <div className="progress-section">
      <div className="progress-label">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${widthPct}%`,
            background: `linear-gradient(90deg, ${gradient})`,
          }}
        />
      </div>
    </div>
  );
});

export default NutrientProgressBar;
