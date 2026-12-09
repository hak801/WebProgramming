import React from 'react';
import { useTilt3D } from '../../hooks/useTilt3D';

const VARIANT_CLASS_MAP = {
  glass: 'glass-card',
  panel: 'meal-plan-card',
  item: 'meal-item',
  subtle: 'customizer-card',
};

export default function Card({
  as: Component = 'div',
  variant = 'panel',
  title = null,
  backgroundColor = undefined,
  headerLeft = null,
  headerRight = null,
  enableTilt = false,
  tiltMaxDeg = 6,
  className = '',
  style,
  onMouseMove,
  onMouseLeave,
  children,
  ...rest
}) {
  const { tiltStyle, handleMouseMove, handleMouseLeave } = useTilt3D(tiltMaxDeg);
  const variantClass = VARIANT_CLASS_MAP[variant] || VARIANT_CLASS_MAP.panel;
  const mergedClassName = [variantClass, className].filter(Boolean).join(' ');
  const baseStyle = backgroundColor ? { backgroundColor, ...style } : style;
  const mergedStyle = enableTilt ? { ...tiltStyle, ...baseStyle } : baseStyle;

  const handleMove = (event) => {
    if (enableTilt) handleMouseMove(event);
    if (onMouseMove) onMouseMove(event);
  };

  const handleLeave = (event) => {
    if (enableTilt) handleMouseLeave(event);
    if (onMouseLeave) onMouseLeave(event);
  };

  const effectiveLeft =
    headerLeft || (title ? <h2 className="card-default-title">{title}</h2> : null);

  return (
    <Component
      className={mergedClassName}
      style={mergedStyle}
      onMouseMove={enableTilt || onMouseMove ? handleMove : undefined}
      onMouseLeave={enableTilt || onMouseLeave ? handleLeave : undefined}
      {...rest}
    >
      {(effectiveLeft || headerRight) && (
        <div className="meal-header card-slot-header">
          <div className="card-slot-left">{effectiveLeft}</div>
          {headerRight && <div className="card-slot-right">{headerRight}</div>}
        </div>
      )}
      {children}
    </Component>
  );
}
