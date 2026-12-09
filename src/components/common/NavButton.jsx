import React, { memo } from 'react';

const NavButton = memo(function NavButton({
  onClick,
  icon = '←',
  variant = 'back',
  disabled = false,
  className = '',
  type = 'button',
  children,
  ...rest
}) {
  const mergedClassName = [
    'back-btn',
    variant === 'neutral' ? 'nav-btn-neutral' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={mergedClassName}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </button>
  );
});

export default NavButton;
