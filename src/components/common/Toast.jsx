import React, { memo } from 'react';

const Toast = memo(function Toast({ message, visible, className = '' }) {
  const mergedClassName = ['toast', visible ? 'show' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div role="status" aria-live="polite" className={mergedClassName}>
      {message}
    </div>
  );
});

export default Toast;
