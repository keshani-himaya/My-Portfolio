import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import { EASE_PREMIUM } from '../../utils/motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const displayName = profileData.fullName.startsWith('[')
  ? 'Portfolio'
  : profileData.fullName;

/* Breathing room kept between the sticky header and a landed section. */
const ANCHOR_GAP = 24;

/**
 * Floating pill navigation. Links scroll to a measured offset instead of a raw
 * hash jump, and the active section is resolved against a fixed reading line so
 * short sections still register. The shared-layout indicator then travels
 * between links.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    let frame = 0;

    /* Everything above the reading line belongs to the section in force there,
       which keeps the highlight correct at any section height. */
    const update = () => {
      frame = 0;
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
      const marker = window.scrollY + headerHeight + window.innerHeight * 0.18;
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      let current = sections[0].id;
      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      });
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock the page only while the menu is open, restoring whatever was there
     before (a preloader lock, for example) instead of clearing it on mount. */
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;

    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - ANCHOR_GAP;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  /**
   * Measured scrolling rather than the bare hash jump: the section lands just
   * below the sticky header, and releasing the mobile scroll lock first keeps
   * the target position from shifting mid-jump.
   */
  const handleNavClick = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    document.body.style.overflow = '';
    setMobileOpen(false);
    window.history.pushState(null, '', `#${id}`);
    scrollToSection(id);
  };

  const ease = prefersReducedMotion ? { duration: 0 } : { duration: 0.34, ease: EASE_PREMIUM };

  return (
    <>
      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary/40"
      />

      <header
        ref={headerRef}
        className="sticky top-0 z-40 px-3 pt-3 sm:px-8 sm:pt-4 lg:px-12 xl:px-16"
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex h-14 max-w-[96rem] items-center justify-between gap-3 rounded-full border px-3 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 sm:px-4 ${
            scrolled
              ? 'border-brand-border bg-[#E7DBF3]/90 shadow-card'
              : 'border-white/50 bg-white/45'
          }`}
        >
          <a href="#home" className="flex min-w-0 items-center gap-2.5 pl-1">
            <img
              src="/images/brand/monogram.png"
              alt=""
              width="200"
              height="168"
              decoding="async"
              className="h-10 w-auto shrink-0"
            />
            <span className="min-w-0 truncate font-sans text-sm font-semibold tracking-tight text-brand-primary sm:text-[15px]">
              {displayName}
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => handleNavClick(event, item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative flex items-center px-2.5 py-1.5 font-sans text-sm font-medium tracking-wide transition-colors duration-200 xl:px-3.5 ${
                      isActive ? 'text-white' : 'text-brand-ink hover:text-brand-primary'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 rounded-full bg-brand-primary"
                        transition={ease}
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-white/70 text-brand-primary transition-colors duration-200 hover:border-brand-primary lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" />
              ) : (
                <Menu className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.26, ease: EASE_PREMIUM }}
              className="absolute inset-x-3 top-full z-40 mt-2 overflow-hidden rounded-3xl border border-brand-border bg-[#F4ECFA]/97 p-2 shadow-soft backdrop-blur-xl sm:inset-x-5 lg:hidden"
            >
              <ul className="space-y-0.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => handleNavClick(event, item.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors duration-200 ${
                          isActive
                            ? 'bg-brand-primary text-white'
                            : 'text-brand-ink hover:bg-white/70'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs opacity-60">
                          {String(NAV_ITEMS.indexOf(item) + 1).padStart(2, '0')}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
