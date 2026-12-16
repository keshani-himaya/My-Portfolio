import React from 'react';
import {
  AlertCircle,
  ExternalLink,
  FileText,
  Github,
  UserCheck,
  Wrench,
} from 'lucide-react';
import ToolChip from '../ui/ToolChip';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

/**
 * Accessible project detail modal displaying complete project evidence:
 * screenshot, description, problem addressed, individual contribution,
 * tools used, and available GitHub/Live Demo links.
 */
export default function ProjectModal({ project, onClose }) {
  const hasGithub = Boolean(project?.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project?.liveUrl && project.liveUrl.trim());

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project?.title || ''}
      subtitle={
        project ? `${project.category} • ${project.timeframe}` : undefined
      }
    >
      {project && (
        <div className="space-y-6">
          <div className="relative overflow-hidden rounded-2xl border border-brand-border bg-brand-surface">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-video w-full object-cover"
            />
            {project.isPlaceholderImage && (
              <span className="absolute bottom-3 right-3 rounded-md bg-brand-primary/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                Placeholder Graphic — Replace with Real Screenshot
              </span>
            )}
          </div>

          <div className="rounded-2xl border border-brand-border bg-brand-secondary p-4">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <FileText className="h-3.5 w-3.5 text-brand-accent" />
              Project Description
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-brand-ink">
              {project.description}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-4">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <AlertCircle className="h-3.5 w-3.5 text-brand-accent" />
                Problem Addressed
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                {project.problem}
              </p>
            </div>

            <div className="rounded-2xl border border-brand-accent/35 bg-brand-accentSoft/45 p-4">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <UserCheck className="h-3.5 w-3.5 text-brand-primary" />
                Individual Contribution
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink">
                {project.contribution}
              </p>
            </div>
          </div>

          <div>
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <Wrench className="h-3.5 w-3.5 text-brand-accent" />
              Technologies &amp; Tools Used
            </h4>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {project.tools.map((tool) => (
                <ToolChip key={tool} tool={tool} />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border pt-4">
            <div className="flex flex-wrap items-center gap-3">
              {hasGithub ? (
                <Button
                  href={project.githubUrl}
                  target="_blank"
                  variant="primary"
                  size="sm"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </Button>
              ) : (
                <span className="rounded-lg border border-dashed border-brand-border px-3 py-1.5 text-xs text-brand-muted">
                  [PLACEHOLDER: GitHub URL not yet linked]
                </span>
              )}

              {hasLive ? (
                <Button
                  href={project.liveUrl}
                  target="_blank"
                  variant="outline"
                  size="sm"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demonstration
                </Button>
              ) : (
                <span className="rounded-lg border border-dashed border-brand-border px-3 py-1.5 text-xs text-brand-muted">
                  [PLACEHOLDER: Live Demo URL not yet linked]
                </span>
              )}
            </div>

            <Button variant="ghost" size="sm" onClick={onClose}>
              Close (Esc)
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
