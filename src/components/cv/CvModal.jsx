import React from 'react';
import { Clock, Download, ExternalLink } from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

/**
 * Interactive PDF CV preview modal with direct download, new-tab open,
 * and pending-CV indicator when placeholder PDF is active.
 */
export default function CvModal({ isOpen, onClose }) {
  const { cv, fullName } = profileData;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Curriculum Vitae (PDF)"
      subtitle={`${fullName} • Last updated: ${cv.lastUpdated}`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-4">
        {cv.isPending && (
          <div className="flex items-center gap-2.5 rounded-2xl border border-brand-accent/35 bg-brand-accentSoft/60 px-4 py-2.5 text-xs font-medium text-brand-primary sm:text-sm">
            <Clock className="h-4 w-4 shrink-0 text-brand-accent" />
            <span>
              <strong>CV Pending:</strong> Currently displaying the structural placeholder PDF stored in{' '}
              <code>public/documents/</code>. Replace it with your final CV before submission.
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-border bg-brand-surface px-4 py-3">
          <p className="text-xs text-brand-muted sm:text-sm">
            Open the actual PDF directly in a new browser tab or download a copy.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              href={cv.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="sm"
            >
              <ExternalLink className="h-4 w-4" />
              View CV
            </Button>
            <Button
              href={cv.fileUrl}
              download={cv.downloadName}
              variant="primary"
              size="sm"
            >
              <Download className="h-4 w-4" />
              Download CV
            </Button>
          </div>
        </div>

        <div className="h-[62vh] w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-surface">
          <img
            src={cv.fileUrl_img}
            title="Curriculum Vitae PDF Preview"
            className="h-full w-full"
          />
        </div>
      </div>
    </Modal>
  );
}
