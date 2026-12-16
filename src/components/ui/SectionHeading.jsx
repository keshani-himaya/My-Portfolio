import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM, viewportSettings } from '../../utils/motion';

/**
 * Editorial section header. The number and rule are decorative; the title stays in the heading.
 */
export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  const prefersReducedMotion = useReducedMotion();
  const alignment =
    align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left';

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportSettings}
      transition={{ duration: 0.55, ease: EASE_PREMIUM }}
      className={`mb-10 flex max-w-3xl flex-col sm:mb-14 ${alignment}`}
    >
      {(number || eyebrow) && (
        <p className="mb-3.5 flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary sm:text-[13px]">
          {number && <span>{number}</span>}
          <span className="h-px w-8 bg-brand-accent" aria-hidden="true" />
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <h2 className="section-title text-brand-primary">{title}</h2>
      {description && (
        <p className="prose-copy mt-4 max-w-xl text-brand-ink">{description}</p>
      )}
    </motion.header>
  );
}
