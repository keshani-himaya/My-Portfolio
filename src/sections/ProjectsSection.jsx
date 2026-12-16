import React, { Suspense, lazy, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ProjectCard from '../components/projects/ProjectCard';
import SectionHeading from '../components/ui/SectionHeading';
import SectionWrapper from '../components/ui/SectionWrapper';
import { projectCategories, projectsData } from '../data/portfolioData';
import { EASE_PREMIUM } from '../utils/motion';

const ProjectModal = lazy(() => import('../components/projects/ProjectModal'));

/**
 * Projects (#projects): animated category filtering with layout transitions.
 * Cards leave and enter in place, so the grid never jumps to the top.
 */
export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <SectionWrapper id="projects">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          number="04"
          eyebrow="Projects"
          title="Selected Work & Case Studies"
          description="Problem, contribution, tools and evidence for each piece of work."
        />

        <div className="mb-10 flex shrink-0 flex-col items-start gap-2 sm:mb-14 md:items-end">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 border border-brand-border bg-brand-card/70 p-1 backdrop-blur-sm"
          >
            {projectCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative shrink-0 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200 sm:text-[13px] ${
                    isSelected ? 'text-white' : 'text-brand-muted hover:text-brand-primary'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 bg-brand-primary"
                      transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative">{category}</span>
                </button>
              );
            })}
          </div>
          <span className="pl-1 font-mono text-xs uppercase tracking-[0.14em] text-brand-muted">
            {String(filteredProjects.length).padStart(2, '0')} shown
          </span>
        </div>
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={!prefersReducedMotion}>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.38, ease: EASE_PREMIUM }}
              className="h-full"
            >
              <ProjectCard project={project} onSelect={setActiveProject} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Suspense fallback={null}>
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </Suspense>
    </SectionWrapper>
  );
}
