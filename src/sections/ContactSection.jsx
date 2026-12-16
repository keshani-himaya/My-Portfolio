import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import SectionWrapper from '../components/ui/SectionWrapper';
import { profileData } from '../data/portfolioData';
import useSpotlight from '../utils/useSpotlight';

/**
 * One profile tile. The accent bar grows from the centre on hover — a quieter
 * signal than lifting every surface at once.
 */
function ProfileTile({ href, label, detail, icon: Icon, isPlaceholder, external = true }) {
  const spotlight = useSpotlight();

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...spotlight}
      className="group surface-card spotlight-card card-glow relative flex min-w-0 items-center gap-4 overflow-hidden px-4 py-4 pl-5 hover:-translate-y-1"
    >
      <span
        className="absolute inset-y-0 left-0 w-[3px] origin-center scale-y-0 bg-brand-accent transition-transform duration-[400ms] ease-premium group-hover:scale-y-100 group-focus-visible:scale-y-100"
        aria-hidden="true"
      />

      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-primarySoft text-brand-primary transition-colors duration-300 group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-display text-lg font-semibold text-brand-primary">
            {label}
          </span>
          {isPlaceholder && (
            <span className="rounded-full border border-brand-border bg-brand-secondary px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-brand-muted">
              Placeholder
            </span>
          )}
        </span>
        <span className="mt-1 block break-words text-sm text-brand-muted">
          {detail}
        </span>
      </span>

      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-border text-brand-primary transition-all duration-300 group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-white">
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" aria-hidden="true" />
      </span>
    </a>
  );
}

/**
 * Contact (#contact): a direct email route plus verified public profiles.
 * No form and no backend, so there is nothing that can silently fail.
 */
export default function ContactSection() {
  const { contact } = profileData;
  const [copied, setCopied] = useState(false);
  const [copyNote, setCopyNote] = useState('');
  const spotlight = useSpotlight();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setCopyNote('Email copied to clipboard.');
      window.setTimeout(() => {
        setCopied(false);
        setCopyNote('');
      }, 2400);
    } catch {
      setCopyNote(`Copy manually: ${contact.email}`);
    }
  };

  return (
    <SectionWrapper id="contact" tinted>
      <SectionHeading
        number="06"
        eyebrow="Contact"
        title="Let’s Connect"
        description="Email is the fastest route. Profiles below cover the rest."
      />

      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div
          {...spotlight}
          className="surface-card card-glow spotlight-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand-muted">
                <Mail className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                Direct email
              </span>
              {contact.isPlaceholderEmail && (
                <span className="rounded-full border border-brand-border bg-brand-secondary px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-brand-muted">
                  Placeholder
                </span>
              )}
            </div>

            <a
              href={`mailto:${contact.email}`}
              className="mt-5 block break-all font-display text-[clamp(1.25rem,2.7vw,1.9rem)] font-medium leading-snug text-brand-primary underline decoration-brand-accent/40 decoration-1 underline-offset-[6px] transition-colors hover:decoration-brand-accent"
            >
              {contact.email}
            </a>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brand-muted sm:text-base">
              Open to internship and graduate opportunities in software development,
              front-end engineering, UI/UX and system analysis.
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <Button href={`mailto:${contact.email}`} variant="primary" size="md" className="w-full sm:w-auto">
              <Mail className="h-4 w-4" />
              Email me
            </Button>
            <Button onClick={handleCopyEmail} variant="outline" size="md" className="w-full sm:w-auto">
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-brand-accent" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy address
                </>
              )}
            </Button>
            <span
              role="status"
              aria-live="polite"
              className="min-h-[1.25rem] text-sm font-medium text-brand-primary sm:ml-1"
            >
              {copyNote}
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3 lg:col-span-5">
          <ProfileTile
            href={contact.linkedinUrl}
            label="LinkedIn"
            detail="Academic milestones and career updates"
            icon={Linkedin}
            isPlaceholder={contact.isPlaceholderLinkedIn}
          />
          <ProfileTile
            href={contact.githubUrl}
            label="GitHub"
            detail="Repositories and project commits"
            icon={Github}
            isPlaceholder={contact.isPlaceholderGitHub}
          />
          {contact.otherPlatform?.url ? (
            <ProfileTile
              href={contact.otherPlatform.url}
              label={contact.otherPlatform.label}
              detail="Additional professional portfolio"
              icon={Globe}
            />
          ) : (
            <div className="flex items-start gap-3 rounded-2xl border border-dashed border-brand-border bg-brand-secondary/60 px-4 py-4 text-[13px] leading-relaxed text-brand-muted sm:text-sm">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
              <span>
                Only approved public profiles are linked — no home address, private
                phone number or identity details.
              </span>
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
