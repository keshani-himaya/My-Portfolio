import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../../data/portfolioData';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#cv', label: 'CV' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Royal-purple close. Magenta is limited to a single hairline.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#F000D8] bg-[linear-gradient(158deg,#3C0378_0%,#35006F_44%,#22004A_100%)] text-white">
      <span
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-[#F000D8]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="section-container relative py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-white/25 font-display text-sm tracking-[0.12em]">
                {profileData.monogram}
              </span>
              <span className="font-display text-2xl text-white">{profileData.fullName}</span>
            </div>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/85">{profileData.title}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/80 transition-colors duration-200 hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-start gap-3 lg:col-span-3 lg:justify-end">
            <a
              href={`mailto:${profileData.contact.email}`}
              aria-label="Send email"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors duration-200 hover:border-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={profileData.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors duration-200 hover:border-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profileData.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors duration-200 hover:border-white"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/75 sm:flex-row sm:justify-between">
          <p>
            © {currentYear} {profileData.fullName}
          </p>
          <p>TICT2252 – System Analysis &amp; Design</p>
        </div>
      </div>
    </footer>
  );
}
