import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, BadgeCheck, BookOpen, GraduationCap } from 'lucide-react';
import { certificatesData, educationData } from '../data/portfolioData';
import SectionHeading from '../components/ui/SectionHeading';
import SectionWrapper from '../components/ui/SectionWrapper';
import {
  EASE_PREMIUM,
  staggerContainer,
  staggerItem,
  viewportSettings,
} from '../utils/motion';

/**
 * Education (#education): the flagship qualification sits in a gradient-headed
 * card whose highlights, coursework and certifications live behind animated
 * tabs, so the wall of bullets, chips and badges only appears on demand.
 */
export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('certificates');
  const primary = educationData[0];

  const tabs = [
    {
      id: 'certificates',
      label: 'Certificates',
      icon: BadgeCheck,
      count: certificatesData.length,
    },
    {
      id: 'highlights',
      label: 'Highlights',
      icon: Award,
      count: primary?.highlights?.length || 0,
    },
    {
      id: 'coursework',
      label: 'Coursework',
      icon: BookOpen,
      count: primary?.coursework?.length || 0,
    },
  ];

  const handleTabKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const buttons = Array.from(
      event.currentTarget.parentElement.querySelectorAll('[role="tab"]'),
    );
    const currentIndex = buttons.indexOf(event.currentTarget);
    const nextIndex =
      event.key === 'ArrowRight'
        ? (currentIndex + 1) % buttons.length
        : (currentIndex - 1 + buttons.length) % buttons.length;
    buttons[nextIndex]?.focus();
    setActiveTab(tabs[nextIndex].id);
  };

  const hasHighlights = Boolean(primary?.highlights?.length);
  const hasCoursework = Boolean(primary?.coursework?.length);

  return (
    <SectionWrapper id="education">
      <SectionHeading
        number="02"
        eyebrow="Education"
        title="Academic Foundation"
        description="Programmes, periods of study, coursework and certifications."
      />

      <motion.ol
        initial={prefersReducedMotion ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={viewportSettings}
        variants={staggerContainer}
        className="grid gap-6"
        aria-label="Education history"
      >
        {primary && (
          <motion.li variants={staggerItem} className="min-w-0">
            <article className="card-glow flex h-full flex-col overflow-hidden rounded-3xl border border-brand-primary/15 bg-gradient-to-br from-white via-brand-card to-brand-accentSoft/60 shadow-soft">
              {/* Gradient header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#24004D] via-[#5B169E] to-[#A23ED6] p-6 text-white sm:p-8">
                <span
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/15 blur-3xl"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-24 left-1/3 h-44 w-44 rounded-full bg-brand-accent/30 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/30 bg-white/15 text-white backdrop-blur-sm">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
                        <span>01</span>
                        <span className="h-px w-5 bg-white/35" aria-hidden="true" />
                        {primary.period}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-medium leading-snug text-white sm:text-[1.6rem]">
                        {primary.degree}
                      </h3>
                      <p className="mt-1.5 text-[15px] text-white/80 sm:text-base">
                        {primary.institution}
                      </p>
                    </div>
                  </div>

                  {primary.status && (
                    <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm sm:text-[13px]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#7dffb3]"
                        aria-hidden="true"
                      />
                      {primary.status}
                    </span>
                  )}
                </div>
              </div>

              {/* Tabbed detail body */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div
                  role="tablist"
                  aria-label="Academic details"
                  className="relative inline-flex w-full items-center gap-1 rounded-full border border-brand-border bg-white/70 p-1 backdrop-blur-sm sm:w-auto sm:self-start"
                >
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    const Icon = tab.icon;

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        id={`edu-tab-${tab.id}`}
                        aria-selected={isActive}
                        aria-controls={`edu-panel-${tab.id}`}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => setActiveTab(tab.id)}
                        onKeyDown={handleTabKeyDown}
                        className={`relative flex flex-1 items-center justify-center gap-2 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 sm:px-4 sm:text-[11px] sm:tracking-[0.12em] ${
                          isActive
                            ? 'text-white'
                            : 'text-brand-muted hover:text-brand-primary'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="edu-tab-pill"
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-primary to-[#7D4FC4] shadow-[0_10px_24px_-14px_rgba(53,0,111,0.9)]"
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.32,
                              ease: EASE_PREMIUM,
                            }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative flex items-center gap-1.5">
                          <Icon className="hidden h-3.5 w-3.5 sm:block" aria-hidden="true" />
                          {tab.label}
                          <span
                            className={`text-[10px] ${
                              isActive ? 'text-white/75' : 'text-brand-muted/70'
                            }`}
                          >
                            {String(tab.count).padStart(2, '0')}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeTab}
                      id={`edu-panel-${activeTab}`}
                      role="tabpanel"
                      aria-labelledby={`edu-tab-${activeTab}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.3,
                        ease: EASE_PREMIUM,
                      }}
                    >
                      {activeTab === 'highlights' ? (
                        hasHighlights ? (
                          <ul className="grid gap-2.5">
                            {primary.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-3 rounded-2xl border-l-2 border-l-brand-accent bg-brand-primarySoft/50 px-4 py-3 text-[15px] leading-relaxed text-brand-ink"
                              >
                                <Award
                                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                                  aria-hidden="true"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-[15px] text-brand-muted">
                            Details to be added once verified.
                          </p>
                        )
                      ) : activeTab === 'coursework' ? (
                        hasCoursework ? (
                          <ul className="flex flex-wrap gap-2">
                            {primary.coursework.map((course) => (
                              <li key={course}>
                                <span className="inline-flex items-center rounded-full border border-brand-border bg-white/80 px-3.5 py-1.5 text-[13px] font-medium leading-tight text-brand-primary transition-colors duration-200 hover:border-brand-accent hover:bg-brand-accentSoft">
                                  {course}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-[15px] text-brand-muted">
                            Subjects to be added.
                          </p>
                        )
                      ) : (
                        <ul className="grid gap-3 sm:grid-cols-3">
                          {certificatesData.map((certificate) => (
                            <li key={certificate.id}>
                              <figure className="card-glow group flex h-full flex-col items-center rounded-2xl border border-brand-border bg-white/80 p-3 text-center transition-transform duration-300 hover:-translate-y-1">
                                <img
                                  src={certificate.image}
                                  alt={`${certificate.title} badge from ${certificate.issuer}`}
                                  width="280"
                                  height="280"
                                  loading="lazy"
                                  decoding="async"
                                  className="aspect-square w-full max-w-[8.25rem] rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                                />
                                <figcaption className="mt-2">
                                  <span className="block text-[13px] font-semibold leading-snug text-brand-primary">
                                    {certificate.title}
                                  </span>
                                  <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.1em] text-brand-muted">
                                    {certificate.issuer}
                                  </span>
                                </figcaption>
                              </figure>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </article>
          </motion.li>
        )}
      </motion.ol>
    </SectionWrapper>
  );
}
