import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderKanban, Github } from 'lucide-react';
import ToolChip from '../ui/ToolChip';
import Button from '../ui/Button';
import useSpotlight from '../../utils/useSpotlight';

/**
 * Project card: the preview carries the weight. Metadata sits underneath as a
 * quiet caption row so three cards can sit side by side without competing.
 */
export default function ProjectCard({ project, onSelect }) {
  const prefersReducedMotion = useReducedMotion();
  const spotlight = useSpotlight();
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

  return (
    <motion.article
      {...spotlight}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="sheen-border spotlight-card card-glow group relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-brand-card shadow-card"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative block aspect-[16/11] w-full overflow-hidden bg-brand-surface text-left"
        aria-label={`View details for ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.05]"
        />

        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0A2E]/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95"
          aria-hidden="true"
        />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 border border-white/40 bg-white/90 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-brand-primary backdrop-blur-sm">
          <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
          {project.category}
        </span>

        <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-brand-accent text-white opacity-0 transition-all duration-[400ms] ease-premium group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>

        {project.isPlaceholderImage && (
          <span className="absolute bottom-3 left-3 rounded-sm bg-[#1A0A2E]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
            Placeholder preview
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-6">
        {project.timeframe && (
          <span className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-muted">
            {project.timeframe}
          </span>
        )}
        <h3 className="font-display text-xl font-semibold leading-snug text-brand-primary sm:text-[1.35rem]">
          {project.title}
        </h3>

        <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-brand-muted">
          {project.shortDescription}
        </p>

        <div className="mb-5 mt-4 flex flex-wrap items-center gap-2">
          {project.tools.map((tool) => (
            <ToolChip key={tool} tool={tool} />
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-brand-border/80 pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="group/btn inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-primary transition-colors hover:text-brand-accent"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-1.5">
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex h-8 w-8 items-center justify-center border border-brand-border text-brand-primary transition-colors hover:border-brand-accent hover:bg-brand-primarySoft"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            )}
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demonstration`}
                className="inline-flex h-8 w-8 items-center justify-center border border-brand-border text-brand-primary transition-colors hover:border-brand-accent hover:bg-brand-primarySoft"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onSelect(project)}
        className="sr-only"
      >
        Open {project.title}
      </Button>
    </motion.article>
  );
}
