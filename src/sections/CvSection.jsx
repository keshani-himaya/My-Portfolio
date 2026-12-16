import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink, Expand, FileText } from 'lucide-react';
import Button from '../components/ui/Button';
import SectionWrapper from '../components/ui/SectionWrapper';
import { profileData } from '../data/portfolioData';
import { EASE_PREMIUM } from '../utils/motion';

/** A few faux text lines, widths chosen to read like real prose. */
const LINES = ['92%', '86%', '78%', '88%', '64%'];

function TextLines({ widths, className = '' }) {
  return widths.map((width, index) => (
    <span
      key={`${width}-${index}`}
      className={`block h-[3px] rounded-full bg-brand-primary/15 ${className}`}
      style={{ width }}
    />
  ));
}

/**
 * Document preview. Drawn with layout primitives so it stays crisp at any size
 * and costs no extra download. It doubles as the control that opens the in-page
 * viewer, so the sheet is presented as an interactive object.
 */
function CvPaper({ monogram, onOpenCv }) {
  const Sheet = onOpenCv ? 'button' : 'div';

  return (
    <div className="group/paper relative mx-auto w-full max-w-[17.5rem] lg:max-w-[19rem]">
      <div
        className="pointer-events-none absolute -inset-6 rounded-[32px] bg-brand-accent/12 blur-2xl"
        aria-hidden="true"
      />

      <Sheet
        {...(onOpenCv
          ? { type: 'button', onClick: onOpenCv, 'aria-label': 'Preview the CV inside this page' }
          : {})}
        className={`relative block w-full origin-bottom overflow-hidden rounded-lg bg-white p-4 text-left shadow-[0_30px_60px_-30px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-premium ${
          onOpenCv
            ? '-rotate-2 group-hover/paper:-translate-y-2 group-hover/paper:rotate-0 focus-visible:rotate-0'
            : ''
        }`}
        style={{ aspectRatio: '210 / 297' }}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-primary font-display text-[9px] tracking-[0.1em] text-white">
            {monogram}
          </span>
          <span className="flex-1 space-y-1">
            <span className="block h-[5px] w-3/5 rounded-full bg-brand-primary/70" />
            <span className="block h-[3px] w-2/5 rounded-full bg-brand-primary/25" />
          </span>
        </div>

        <span className="mt-3 block h-[2px] w-8 bg-brand-accent" aria-hidden="true" />

        <div className="mt-3 space-y-1.5">
          <TextLines widths={LINES} />
        </div>

        <div className="mt-4 flex items-center gap-1.5">
          <span className="h-[4px] w-10 rounded-full bg-brand-primary/50" />
          <span className="h-px flex-1 bg-brand-primary/12" />
        </div>

        <div className="mt-2 space-y-1.5">
          <TextLines widths={['84%', '90%', '72%']} />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {[0, 1].map((column) => (
            <span key={column} className="space-y-1 rounded-sm border border-brand-primary/10 p-1.5">
              <span className="block h-[3px] w-2/3 rounded-full bg-brand-primary/35" />
              <span className="block h-[3px] w-full rounded-full bg-brand-primary/12" />
              <span className="block h-[3px] w-4/5 rounded-full bg-brand-primary/12" />
            </span>
          ))}
        </div>

        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between">
          <span className="font-mono text-[6.5px] uppercase tracking-[0.18em] text-brand-primary/45">
            Curriculum Vitae
          </span>
          <span className="font-mono text-[6.5px] uppercase tracking-[0.18em] text-brand-primary/45">
            A4 · PDF
          </span>
        </div>
      </Sheet>

      {onOpenCv && (
        <span className="pointer-events-none absolute -right-2 -top-2 flex items-center gap-1 rounded-full bg-brand-accent px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-white opacity-0 transition-opacity duration-300 group-hover/paper:opacity-100">
          <Expand className="h-2.5 w-2.5" aria-hidden="true" />
          Expand
        </span>
      )}
    </div>
  );
}

/**
 * CV (#cv): a deep ink panel holds the document preview on the left and a single
 * clear download action on the right. The section keeps the placeholder state
 * visible so it is obvious the PDF is not final.
 */
export default function CvSection({ onOpenCv }) {
  const { cv } = profileData;
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="cv">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: EASE_PREMIUM }}
        className="dark-surface relative overflow-hidden rounded-[32px] border border-white/10 bg-[#1A0A2E] shadow-soft"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          aria-hidden="true"
        >
          <div className="absolute -left-16 top-0 h-56 w-56 rounded-full bg-[#6D3AB0]/30 blur-3xl" />
          <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-brand-accent/12 blur-3xl" />
        </div>

        <div className="relative grid items-center gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-14">
          <div className="lg:col-span-5">
            <CvPaper monogram={profileData.monogram} onOpenCv={onOpenCv} />
          </div>

          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#D7C6EB]">
              <span>05</span>
              <span className="h-px w-8 bg-brand-accent" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Curriculum Vitae
              </span>
            </p>

            <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-tight text-white">
              View or download my CV
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#EFE5FA]/90 sm:text-[17px]">
              {cv.invitation}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-[#D7C6EB]">
              <span>PDF</span>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" aria-hidden="true" />
              <span>
                Last updated <span className="text-white">{cv.lastUpdated}</span>
              </span>
              {cv.isPending && (
                <span className="rounded-full border border-white/25 px-2.5 py-0.5 text-[11px] normal-case tracking-[0.06em] text-[#EFE5FA]">
                  Placeholder
                </span>
              )}
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
              {cv.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] leading-relaxed text-[#EFE5FA]/90 sm:text-base"
                >
                  <span
                    className="mt-[0.65rem] h-px w-4 shrink-0 bg-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href={cv.fileUrl}
                download={cv.downloadName}
                variant="light"
                size="lg"
                className="w-full rounded-full sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download CV
              </Button>
              <Button
                href={cv.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="lightOutline"
                size="lg"
                className="w-full rounded-full sm:w-auto"
              >
                <ExternalLink className="h-4 w-4" />
                View CV
              </Button>
            </div>

            {onOpenCv && (
              <button
                type="button"
                onClick={onOpenCv}
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#EFE5FA]/85 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Preview inside the page
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
