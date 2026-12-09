import React, { memo } from 'react';

const FoodTag = memo(function FoodTag({ label, excluded = false }) {
  return (
    <span className={`food-tag ${excluded ? 'is-excluded' : ''}`}>
      <span>{label}</span>
      {excluded && <em className="excluded-tag-badge">제외 권장</em>}
    </span>
  );
});

export default FoodTag;
