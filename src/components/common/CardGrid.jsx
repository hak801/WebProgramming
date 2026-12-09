import React, { memo } from 'react';

const CardGrid = memo(function CardGrid({ maxWidth, children }) {
  return (
    <div
      className="card-grid"
      style={maxWidth ? { maxWidth, margin: '0 auto' } : undefined}
    >
      {children}
    </div>
  );
});

export default CardGrid;
