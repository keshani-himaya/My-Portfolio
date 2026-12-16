import React from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import Button from '../components/ui/Button';
import { EASE_PREMIUM } from '../utils/motion';

/** Placeholder copy is shown without the editing wrapper. */
const tidy = (value = '') =>
  value.replace(/^\[PLACEHOLDER:\s*/i, '').replace(/\]$/, '');

const PARALLAX_SPRING = { stiffness: 90, damping: 18, mass: 0.6 };

/**
 * Editorial hero. Type does the talking; the portrait is revealed with a clip
 * (never a scale, which would distort a face) and two decorative shapes drift
 * slightly against the pointer for depth.
 */
export default function HeroSection({ onOpenCv }) {
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const driftX = useSpring(useTransform(pointerX, [-1, 1], [-16, 16]), PARALLAX_SPRING);
  const driftY = useSpring(useTransform(pointerY, [-1, 1], [-12, 12]), PARALLAX_SPRING);
  const counterX = useSpring(useTransform(pointerX, [-1, 1], [10, -10]), PARALLAX_SPRING);

  const handlePointerMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const enter = (delay) =>
    prefersReducedMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: EASE_PREMIUM },
        };

  const availability = tidy(profileData.availability);

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden"
    >
      <div className="section-container relative grid items-center gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-7 lg:pr-8">
          <motion.div {...enter(0.02)} className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2.5 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary/80">
              <span className="h-px w-7 bg-brand-accent" aria-hidden="true" />
              Portfolio
            </span>
            {availability && (
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-primary/20 bg-white/65 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary backdrop-blur-sm">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-accent opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-accent" />
                </span>
                <span className="truncate">{availability}</span>
              </span>
            )}
          </motion.div>

          <motion.h1
            {...enter(0.1)}
            className="hero-name mt-6 font-display text-brand-primary"
          >
            {profileData.fullName}
          </motion.h1>

          <motion.p
            {...enter(0.2)}
            className="mt-5 max-w-2xl font-sans text-xl font-medium leading-snug text-brand-primary sm:text-2xl"
          >
            {profileData.title}
          </motion.p>

          <motion.p {...enter(0.28)} className="prose-copy mt-4 max-w-2xl">
            {profileData.heroIntro}
          </motion.p>

          <motion.div
            {...enter(0.36)}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              href="#projects"
              variant="primary"
              size="lg"
              className="group w-full rounded-full sm:w-auto"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Button>
            <Button
              onClick={onOpenCv}
              variant="outline"
              size="lg"
              className="w-full rounded-full sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download CV
            </Button>
          </motion.div>

          <motion.div {...enter(0.44)} className="mt-8 flex items-center gap-3">
            {[
              { href: profileData.contact.linkedinUrl, label: 'LinkedIn', Icon: Linkedin },
              { href: profileData.contact.githubUrl, label: 'GitHub', Icon: Github },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-brand-card/80 text-brand-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-accent hover:shadow-glow"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: 0.16, ease: EASE_PREMIUM }}
          className="relative lg:col-span-5"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { x: driftX, y: driftY }}
            className="pointer-events-none absolute -left-6 top-6 h-40 w-40 rounded-full bg-[#B8A2C8]/55 blur-[2px] sm:h-52 sm:w-52"
            aria-hidden="true"
          />
          <motion.div
            style={prefersReducedMotion ? undefined : { x: counterX }}
            className="pointer-events-none absolute -right-1 bottom-10 hidden h-24 w-24 rounded-full border border-[#F000D8]/50 sm:block"
            aria-hidden="true"
          />
          <div className="dot-field pointer-events-none absolute inset-x-4 bottom-0 h-24 opacity-40" aria-hidden="true" />

          <div className="relative mx-auto w-[86%] max-w-md sm:w-full">
            <div className="relative rounded-[28px] bg-brand-card p-2 shadow-soft">
              <div className="rounded-[22px] border border-[#F000D8]/50 p-1.5">
                <motion.div
                  initial={prefersReducedMotion ? false : { clipPath: 'inset(12% 10% 12% 10%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.9, delay: 0.22, ease: EASE_PREMIUM }}
                  className="overflow-hidden rounded-[18px] bg-[#DCCFE9]"
                >
                  <img
                    src={profileData.portrait.src}
                    alt={profileData.portrait.alt}
                    width="480"
                    height="520"
                    fetchpriority="high"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-center"
                  />
                </motion.div>
              </div>

              <span
                className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 border-l border-t border-brand-primary/45"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 border-b border-r border-brand-accent/70"
                aria-hidden="true"
              />
            </div>

            <div className="absolute -bottom-5 -left-3 flex items-center gap-2.5 rounded-2xl border border-brand-border bg-brand-card/95 px-3.5 py-2.5 shadow-card backdrop-blur-sm sm:-left-5">
              <span className="font-display text-base text-brand-primary">
                {profileData.monogram}
              </span>
              <span className="h-3.5 w-px bg-brand-border" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-muted">
                ICT Undergraduate
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {!prefersReducedMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
          aria-hidden="true"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-brand-muted">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 6, 0], opacity: [0.9, 0.3, 0.9] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-brand-primary/60"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </motion.div>
      )}
    </section>
  );
}
