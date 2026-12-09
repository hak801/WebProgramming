import React, { memo } from 'react';

const VARIANT_CLASS_MAP = {
  tip: 'meal-tip',
  warning: 'warning-box',
  info: 'info-box',
};

const InfoCallout = memo(function InfoCallout({
  as: Component = 'div',
  variant = 'tip',
  icon = '💡',
  title,
  items = [],
  className = '',
  children,
}) {
  const baseClass = VARIANT_CLASS_MAP[variant] || VARIANT_CLASS_MAP.tip;
  const mergedClassName = [baseClass, className].filter(Boolean).join(' ');
  const hasStructuredContent = Boolean(title) || items.length > 0;

  if (!hasStructuredContent) {
    return (
      <Component className={mergedClassName}>
        {icon && <span aria-hidden="true">{icon}</span>}
        <div className="callout-body">{children}</div>
      </Component>
    );
  }

  return (
    <Component className={mergedClassName}>
      {title && (
        <h3>
          {icon && <span aria-hidden="true">{icon}</span>}
          <span>{title}</span>
        </h3>
      )}
      {items.length > 0 && (
        <ul className="warning-list">
          {items.map((item, idx) => {
            const key =
              typeof item === 'object' && item !== null ? item.id : `callout-item-${idx}`;
            const text = typeof item === 'object' && item !== null ? item.text : item;
            return <li key={key}>{text}</li>;
          })}
        </ul>
      )}
      {children && <div className="callout-extra">{children}</div>}
    </Component>
  );
});

export default InfoCallout;

export const TipCallout = memo(function TipCallout({ icon = '💡', title, children }) {
  return (
    <InfoCallout variant="tip" icon={icon} title={title}>
      {children}
    </InfoCallout>
  );
});

export const WarningCallout = memo(function WarningCallout({
  title = '주의사항',
  icon = '⚠️',
  items = [],
  children,
}) {
  return (
    <InfoCallout as="aside" variant="warning" icon={icon} title={title} items={items}>
      {children}
    </InfoCallout>
  );
});
