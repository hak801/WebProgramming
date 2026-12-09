import React, { memo } from 'react';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';

const AnimatedNumber = memo(function AnimatedNumber({ value, duration = 1200 }) {
  const animated = useAnimatedNumber(value, duration);
  return <span className="count-num">{animated.toLocaleString()}</span>;
});

export default AnimatedNumber;
