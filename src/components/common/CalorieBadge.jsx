import React, { memo } from 'react';
import AnimatedNumber from './AnimatedNumber';

const CalorieBadge = memo(function CalorieBadge({
  calories,
  label,
  unit = 'kcal',
  icon = '🔥',
  variant = 'inline',
  note,
}) {
  const badgeClass = variant === 'hero' ? 'calorie-badge' : 'meal-kcal';

  return (
    <div className={badgeClass}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {label && <span>{label}</span>}
      <AnimatedNumber value={calories} />
      <span>{unit}</span>
      {note && <span className="calorie-note">{note}</span>}
    </div>
  );
});

export default CalorieBadge;
