import React, { memo } from 'react';
import Card from './Card';

const SelectionCard = memo(function SelectionCard({
  id,
  icon,
  colorVariant = 'green',
  title,
  description,
  onSelect,
  option,
  onClick,
  disabled = false,
  index = 0,
}) {
  const lines = Array.isArray(description) ? description : [description];
  const keyPrefix = id || title;

  const handleClick = (event) => {
    if (onSelect && option) {
      onSelect(option, event);
    } else if (onClick) {
      onClick(event);
    }
  };

  return (
    <Card
      as="button"
      type="button"
      variant="glass"
      enableTilt={!disabled}
      tiltMaxDeg={6}
      className="stagger-card"
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={handleClick}
      disabled={disabled}
    >
      <span className={`card-icon-wrap ${colorVariant}`} aria-hidden="true">
        {icon}
      </span>
      <strong className="card-title">{title}</strong>
      <span className="card-desc">
        {lines.map((line, idx) => (
          <React.Fragment key={`${keyPrefix}-line-${idx}`}>
            {line}
            {idx < lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </span>
      <span className="card-arrow" aria-hidden="true">
        →
      </span>
    </Card>
  );
});

export default SelectionCard;
