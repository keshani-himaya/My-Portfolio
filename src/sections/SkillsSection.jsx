import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/ui/SectionHeading';
import SectionWrapper from '../components/ui/SectionWrapper';
import { skillLogos } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Skills & Expertise (#skills).
 * A two-line logo stream: the marks keep their official brand colours and
 * float on the section surface. Each line is a seamless track (items rendered
 * twice). On desktop the section pins while you scroll: vertical scrolling is
 * held and converted into horizontal travel (top line left, bottom line right)
 * until the logos finish passing, then the page unlocks and scroll resumes.
 * On smaller screens and for reduced-motion users the rows stay unpinned.
 * Hover lift/spin is CSS-only on the inner mark, which keeps the GSAP track
 * transform untouched.
 */
export default function SkillsSection() {
  const pinRef = useRef(null);
  const listRef = useRef(null);

  useLayoutEffect(() => {
    const pin = pinRef.current;
    const list = listRef.current;
    if (!pin || !list) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const animateTracks = (timeline) => {
        const rows = gsap.utils.toArray('[data-logo-row]', list);

        rows.forEach((row) => {
          const track = row.querySelector('[data-logo-track]');
          if (!track) return;

          const movesRight = row.dataset.direction === 'right';
          const from = movesRight ? -50 : 0;
          const to = movesRight ? 0 : -50;

          // The track holds two identical halves, so shifting by exactly
          // -50% loops seamlessly.
          if (timeline) {
            timeline.fromTo(
              track,
              { xPercent: from },
              { xPercent: to, ease: 'none', duration: 1 },
              0,
            );
            return;
          }

          gsap.fromTo(
            track,
            { xPercent: from },
            {
              xPercent: to,
              ease: 'none',
              scrollTrigger: {
                trigger: list,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
              },
            },
          );
        });
      };

      // Desktop: pin the section; vertical scroll locks to the logo motion
      // until both tracks finish travelling, then releases the page.
      mm.add(
        '(prefers-reduced-motion: no-preference) and (min-width: 768px)',
        () => {
          const travel = () => Math.max(window.innerWidth * 1.25, 900);

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: pin,
              start: 'top 15%',
              end: () => `+=${travel()}`,
              pin: true,
              anticipatePin: 1,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });

          animateTracks(timeline);
          // Short hold after the logos land so the finish is readable
          // before the pin releases and vertical scroll resumes.
          timeline.to({}, { duration: 0.25 });
        },
      );

      // Small screens: no pin, the rows still drift with scroll progress.
      mm.add(
        '(prefers-reduced-motion: no-preference) and (max-width: 767px)',
        () => {
          animateTracks(null);
        },
      );

      // Lazy images and late layout shifts can move the trigger bounds.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);

      return () => {
        window.removeEventListener('load', refresh);
        mm.revert();
      };
    }, pin);

    return () => ctx.revert();
  }, []);

  const rows = [
    { id: 'row-left', direction: 'left', logos: skillLogos.slice(0, 7) },
    { id: 'row-right', direction: 'right', logos: skillLogos.slice(7) },
  ];

  const renderLogo = (logo, isDuplicate) => (
    <li
      key={`${isDuplicate ? 'dup-' : ''}${logo.id}`}
      aria-hidden={isDuplicate ? 'true' : undefined}
      className="group flex shrink-0 flex-col items-center px-4 py-2 text-center sm:px-5"
    >
      <span className="relative grid h-20 w-20 place-items-center rounded-full border border-white/70 bg-white/45 shadow-[0_16px_34px_-24px_rgba(45,12,86,0.55)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-brand-accent/40 sm:h-24 sm:w-24">
        <span
          className="pointer-events-none absolute inset-0 rounded-full bg-brand-accent/0 transition-colors duration-300 group-hover:bg-brand-accent/10"
          aria-hidden="true"
        />
        <img
          src={logo.src}
          alt=""
          width="128"
          height="128"
          loading="lazy"
          decoding="async"
          className="relative h-12 w-12 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:h-14 sm:w-14"
        />
      </span>

      <span className="mt-4 text-sm font-semibold text-brand-primary">
        {logo.name}
      </span>

      <span
        className="mt-3 block h-px w-9 origin-left bg-brand-accent opacity-60 transition-transform duration-300 group-hover:scale-x-150"
        aria-hidden="true"
      />
    </li>
  );

  return (
    <SectionWrapper id="skills" tinted>
      <div ref={pinRef}>
        <SectionHeading
          number="03"
          eyebrow="Capabilities"
          title="Skills & Expertise"
          description="The languages and tools I build with."
        />

        <div ref={listRef} className="space-y-3 sm:space-y-4">
          {rows.map((row) => (
            <div
              key={row.id}
              data-logo-row
              data-direction={row.direction}
              className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-safe:overflow-hidden motion-safe:[-webkit-mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)] motion-safe:[mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)]"
            >
              <div data-logo-track className="flex w-max items-center">
                <ul className="flex shrink-0 items-center">
                  {row.logos.map((logo) => renderLogo(logo, false))}
                </ul>
                <ul
                  aria-hidden="true"
                  className="hidden shrink-0 items-center motion-safe:flex"
                >
                  {row.logos.map((logo) => renderLogo(logo, true))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
