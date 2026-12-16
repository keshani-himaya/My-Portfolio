import React from 'react';
import Badge from './Badge';
import { toolLogos } from '../../data/portfolioData';

/**
 * A project tool rendered as its logo mark. Falls back to a text badge
 * for skills that have no logo (e.g. UI Design, Typography).
 */
export default function ToolChip({ tool }) {
  const logo = toolLogos[tool];

  if (!logo) {
    return <Badge variant="neutral">{tool}</Badge>;
  }

  return (
    <span
      role="img"
      aria-label={tool}
      title={tool}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-brand-card p-1.5 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <img src={logo} alt="" loading="lazy" className="h-full w-full object-contain" />
    </span>
  );
}
