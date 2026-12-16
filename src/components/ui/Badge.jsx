import React from 'react';

const VARIANTS = {
  neutral: 'bg-brand-primarySoft text-brand-primary border-brand-border',
  accent: 'bg-brand-card text-brand-primary border-brand-border',
  solid: 'bg-brand-primary text-white border-brand-primary',
  outline: 'bg-brand-card text-brand-ink border-brand-border',
};

/**
 * Quiet label for coursework, tools, and status. Magenta is not used as text.
 */
export default function Badge({
  children,
  variant = 'neutral',
  className = '',
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium leading-tight sm:text-[13px] ${VARIANTS[variant] || VARIANTS.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
