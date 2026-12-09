import React, { memo } from 'react';

const PageHeader = memo(function PageHeader({
  badge,
  title,
  highlight,
  subtitle,
  compact = false,
}) {
  return (
    <header className="page-header" style={compact ? { paddingTop: 0 } : undefined}>
      {badge && <div className="badge">{badge}</div>}
      <h1>
        {title}
        {highlight && (
          <>
            <br />
            <em>{highlight}</em>
          </>
        )}
      </h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
});

export default PageHeader;
