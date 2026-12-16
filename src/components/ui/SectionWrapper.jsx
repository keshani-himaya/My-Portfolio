import React from 'react';

/**
 * Section frame. Tinted bands use the 24% dusty-lilac veil plus hairline edges so the
 * deeper dusk page still shows a clear rhythm between sections.
 * Motion is applied to content inside each section, not to this parent.
 * Anchor offset lives in `html { scroll-padding-top }` only — adding scroll-mt here
 * would double the offset and land sections too far below the sticky header.
 */
export default function SectionWrapper({
  id,
  children,
  className = '',
  tinted = false,
}) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 lg:py-28 ${
        tinted
          ? 'bg-brand-veil shadow-[inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(53,0,111,0.07)]'
          : 'bg-transparent'
      } ${className}`}
    >
      <div className="section-container">{children}</div>
    </section>
  );
}
