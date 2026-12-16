import React from 'react';

const VARIANT_CLASSES = {
  primary:
    'bg-brand-primary text-white shadow-card hover:bg-brand-primaryDark focus-visible:ring-2 focus-visible:ring-brand-primary',
  outline:
    'border border-brand-primary/30 bg-brand-card text-brand-primary hover:border-brand-primary hover:bg-brand-primarySoft',
  light:
    'bg-brand-card text-brand-primary shadow-card hover:bg-brand-primarySoft',
  lightOutline:
    'border border-white/50 bg-transparent text-white hover:bg-white/10',
  ghost: 'text-brand-primary hover:bg-brand-primarySoft',
};

const SIZE_CLASSES = {
  sm: 'min-h-10 px-4 py-2 text-[13px]',
  md: 'min-h-11 px-5 py-2.5 text-[15px]',
  lg: 'min-h-12 px-6 py-3 text-base',
};

/**
 * Polymorphic accessible button / anchor supporting brand variants.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  ...rest
}) {
  const classes = `btn-base ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (href) {
    const safeRel = target === '_blank' ? rel || 'noopener noreferrer' : rel;
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={safeRel}
        onClick={onClick}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}
