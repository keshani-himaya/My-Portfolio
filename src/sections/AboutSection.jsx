import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  GraduationCap,
  Plus,
  Puzzle,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import SectionWrapper from '../components/ui/SectionWrapper';
import { profileData } from '../data/portfolioData';
import { EASE_PREMIUM, staggerContainer, staggerItem, viewportSettings } from '../utils/motion';

const strengthIcons = {
  puzzle: Puzzle,
  book: BookOpen,
  users: Users,
};

/* One bold gradient per strength card so the row reads as a colourful trio. */
const strengthThemes = [
  {
    front:
      'border-white/25 bg-gradient-to-br from-[#24004D] via-[#5B169E] to-[#A23ED6]',
    back: 'border-white/25 bg-gradient-to-br from-[#1c003d] via-[#470d80] to-[#8e2ec9]',
  },
  {
    front:
      'border-white/25 bg-gradient-to-br from-[#6D0063] via-[#C400B2] to-[#FF6AE8]',
    back: 'border-white/25 bg-gradient-to-br from-[#4d0046] via-[#9c008e] to-[#E600CF]',
  },
  {
    front:
      'border-white/25 bg-gradient-to-br from-[#3B1A86] via-[#7D4FC4] to-[#C7A6E6]',
    back: 'border-white/25 bg-gradient-to-br from-[#25105e] via-[#5c34a6] to-[#8e63c9]',
  },
];

/* Card reveals via the stagger, then lifts on hover. */
const strengthCard = {
  ...staggerItem,
  hover: {
    y: -6,
    transition: { type: 'spring', stiffness: 320, damping: 24 },
  },
};

/**
 * About (#about): portrait and quick snapshot on the left, a short lead-in,
 * click-to-flip strength cards, and click-to-open detail panels on the right.
 * Long copy stays in the DOM but only appears when a card is activated.
 */
export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const portrait = profileData.secondaryPortrait;
  const showPortrait = Boolean(portrait?.src);
  const [leadParagraph] = profileData.aboutSummary;
  const lead = (leadParagraph.match(/[^.!?]+[.!?]*/) || [leadParagraph])[0].trim();

  const [flippedStrength, setFlippedStrength] = useState(null);
  const [openPanel, setOpenPanel] = useState(null);

  const panels = [
    {
      id: 'objective',
      title: 'Career Objective',
      icon: Target,
      content: (
        <p className="text-[15px] leading-relaxed text-brand-ink sm:text-base">
          {profileData.careerObjective}
        </p>
      ),
    },
    {
      id: 'academic',
      title: 'Academic Background',
      icon: GraduationCap,
      content: (
        <p className="text-[15px] leading-relaxed text-brand-ink sm:text-base">
          {profileData.academicBackground}
        </p>
      ),
    },
    {
      id: 'direction',
      title: 'Career Direction',
      icon: Sparkles,
      content: (
        <p className="text-[15px] leading-relaxed text-brand-muted sm:text-base">
          {profileData.careerInterests}
        </p>
      ),
    },
    {
      id: 'interests',
      title: 'Areas of Professional Interest',
      icon: Compass,
      content: (
        <ul className="flex flex-wrap gap-2">
          {profileData.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-full border border-brand-border bg-white/85 px-3.5 py-1.5 text-[13px] font-medium text-brand-primary"
            >
              {interest}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  const reveal = {
    initial: prefersReducedMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: viewportSettings,
    transition: { duration: 0.68, ease: EASE_PREMIUM },
  };

  return (
    <SectionWrapper id="about" tinted>
      <SectionHeading
        number="01"
        eyebrow="About"
        title="A clear view of who I am becoming"
        description="Academic context, career direction and the interests that guide the work."
      />

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: portrait & quick snapshot */}
        <motion.div {...reveal} className="space-y-6 lg:col-span-5">
          {showPortrait && (
            <figure className="relative">
              <div
                className="pointer-events-none absolute -left-5 top-10 h-32 w-32 rounded-full bg-brand-lilac/45 blur-[2px]"
                aria-hidden="true"
              />
              <img
                src={portrait.src}
                alt={portrait.alt}
                width="942"
                height="1100"
                loading="lazy"
                decoding="async"
                className="relative mx-auto block h-auto w-full max-w-[22rem] drop-shadow-[0_24px_38px_rgba(45,12,86,0.26)]"
              />
            </figure>
          )}

          <dl className="divide-y divide-brand-border border-y border-brand-border">
            {profileData.focusAreas.map((item) => (
              <div key={item.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-brand-primary">
                  {item.label}
                </dt>
                <dd className="text-[15px] leading-relaxed text-brand-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Right column: short lead, flip strength cards, expandable detail panels */}
        <div className="space-y-8 lg:col-span-7">
          <motion.div {...reveal}>
            <p className="font-display text-2xl font-normal leading-snug text-brand-primary sm:text-[1.9rem]">
              {lead}
            </p>
          </motion.div>

          <div>
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
              Core Strengths
            </h3>
            <motion.ul
              initial={prefersReducedMotion ? 'visible' : 'hidden'}
              whileInView="visible"
              viewport={viewportSettings}
              variants={staggerContainer}
              className="grid gap-4 sm:grid-cols-3"
            >
              {profileData.strengths.map((strength, index) => {
                const Icon = strengthIcons[strength.icon] || Sparkles;
                const isFlipped = flippedStrength === strength.title;
                const theme = strengthThemes[index % strengthThemes.length];

                return (
                  <motion.li
                    key={strength.title}
                    variants={strengthCard}
                    whileHover={prefersReducedMotion ? undefined : 'hover'}
                    className="group h-full"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setFlippedStrength(isFlipped ? null : strength.title)
                      }
                      aria-pressed={isFlipped}
                      aria-label={`${strength.title}. Click to ${isFlipped ? 'hide' : 'show'} details.`}
                      className="block h-full min-h-[12rem] w-full text-left [perspective:1200px]"
                    >
                      <motion.span
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 260, damping: 26 }
                        }
                        className="relative block h-full min-h-[12rem] w-full [transform-style:preserve-3d]"
                      >
                        {/* Front face */}
                        <span
                          className={`card-glow absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl p-5 shadow-[0_24px_48px_-26px_rgba(38,0,82,0.8)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] ${theme.front}`}
                        >
                          <span
                            className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/20 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
                            aria-hidden="true"
                          />
                          <span className="relative flex items-start justify-between">
                            <span className="font-display text-2xl leading-none text-white/70 transition-colors duration-300 group-hover:text-white">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-sm transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-white group-hover:text-brand-primary">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </span>

                          <span className="relative">
                            <span className="block text-[15px] font-semibold leading-snug text-white">
                              {strength.title}
                            </span>
                            <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
                              Click to reveal
                            </span>
                          </span>
                        </span>

                        {/* Back face */}
                        <span
                          className={`absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden rounded-3xl p-5 shadow-[0_24px_48px_-26px_rgba(38,0,82,0.8),0_0_34px_-14px_rgba(240,0,216,0.55)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] ${theme.back}`}
                        >
                          <span className="h-px w-8 bg-white/75" />
                          <span className="text-sm font-medium leading-relaxed text-white">
                            {strength.detail}
                          </span>
                        </span>
                      </motion.span>
                    </button>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>

          <motion.div
            {...reveal}
            className="overflow-hidden rounded-3xl border border-brand-border bg-gradient-to-br from-white via-brand-card to-brand-accentSoft/70 shadow-soft divide-y divide-brand-border/80"
          >
            {panels.map((panel) => {
              const isOpen = openPanel === panel.id;
              const Icon = panel.icon;

              return (
                <div key={panel.id}>
                  <button
                    type="button"
                    onClick={() => setOpenPanel(isOpen ? null : panel.id)}
                    aria-expanded={isOpen}
                    aria-controls={`about-panel-${panel.id}`}
                    className={`group/panel flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors duration-300 ${
                      isOpen
                        ? 'bg-gradient-to-r from-brand-primarySoft via-brand-accentSoft/80 to-transparent'
                        : 'hover:bg-gradient-to-r hover:from-brand-primarySoft/80 hover:to-brand-accentSoft/50'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                          isOpen
                            ? 'bg-brand-accent text-white shadow-glow'
                            : 'bg-brand-primarySoft text-brand-accent group-hover/panel:bg-brand-accent group-hover/panel:text-white'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="h-3.5 w-3.5 transition-transform duration-300 group-hover/panel:scale-110" />
                      </span>
                      {panel.title}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EASE_PREMIUM }}
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? 'border-transparent bg-brand-accent text-white shadow-glow'
                          : 'border-brand-primary/20 bg-white text-brand-primary group-hover/panel:border-brand-accent/60 group-hover/panel:text-brand-accent'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`about-panel-${panel.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.38,
                          ease: EASE_PREMIUM,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5">{panel.content}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
