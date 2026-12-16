import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/portfolioData';

/**
 * Boot screen. It runs a short, deterministic ramp, waits for the real window
 * load event, then iris-closes away to hand off to the page.
 */
const MIN_VISIBLE_MS = 420;
const MAX_VISIBLE_MS = 1600;
const RAMP_MS = 460; // 0 → ~90% while the page is still loading
const FINISH_MS = 170; // remaining tail once the load event fires
const HOLD_MS = 80;
const RING_RADIUS = 44;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const EASE_OUT = [0.22, 1, 0.36, 1];
const EASE_IN_OUT = [0.76, 0, 0.24, 1];

const displayName = profileData.fullName.startsWith('[')
  ? 'Portfolio'
  : profileData.fullName;

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [pageLoaded, setPageLoaded] = useState(
    () => document.readyState === 'complete',
  );
  const startedAtRef = useRef(0);
  const progressRef = useRef(0);
  const finishAtRef = useRef(0);
  const finishFromRef = useRef(0);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (pageLoaded) return undefined;
    const handleLoad = () => setPageLoaded(true);
    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, [pageLoaded]);

  // Keep the page still behind the boot screen.
  useEffect(() => {
    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    return () => {
      body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!startedAtRef.current) startedAtRef.current = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const elapsed = now - startedAtRef.current;
      // MAX_VISIBLE_MS keeps a stalled network from trapping the reader.
      const ready = pageLoaded || elapsed >= MAX_VISIBLE_MS;

      if (ready && !finishAtRef.current) {
        finishAtRef.current = now;
        finishFromRef.current = progressRef.current;
      }

      let value;
      if (finishAtRef.current) {
        const t = Math.min(1, (now - finishAtRef.current) / FINISH_MS);
        value =
          finishFromRef.current + (100 - finishFromRef.current) * easeOutCubic(t);
      } else {
        const t = Math.min(1, elapsed / RAMP_MS);
        // Creep slowly past the ramp cap while the network is still busy.
        const creep = Math.min(4, Math.max(0, elapsed - RAMP_MS) / 600);
        value = Math.min(94, 90 * easeOutCubic(t) + creep);
      }

      progressRef.current = value;
      setProgress(value);

      if (value >= 99.9 && elapsed >= MIN_VISIBLE_MS) {
        if (!completedRef.current) {
          completedRef.current = true;
          window.setTimeout(() => onCompleteRef.current?.(), HOLD_MS);
        }
        return;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [pageLoaded]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      className="preloader-surface fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      initial={{ clipPath: 'circle(150% at 50% 50%)' }}
      animate={{ clipPath: 'circle(150% at 50% 50%)' }}
      exit={{
        clipPath: 'circle(0% at 50% 50%)',
        opacity: 0,
        transition: {
          clipPath: { duration: 0.62, ease: EASE_IN_OUT },
          opacity: { duration: 0.18, delay: 0.44, ease: 'linear' },
        },
      }}
    >
      <span className="sr-only">Loading {displayName}</span>

      <motion.div
        className="relative flex flex-col items-center px-6"
        initial={{ opacity: 0, scale: 0.9, y: 12 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { type: 'spring', stiffness: 260, damping: 21, mass: 0.8 },
        }}
        exit={{
          scale: 1.14,
          opacity: 0,
          transition: { duration: 0.34, ease: EASE_OUT },
        }}
      >
        <div className="relative grid h-32 w-32 place-items-center">
          <motion.div
            className="absolute h-24 w-24 rounded-full bg-brand-accent/20 blur-2xl"
            aria-hidden="true"
            animate={{ scale: [1, 1.18, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity }}
          />

          <motion.svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
            initial={{ rotate: -30, scale: 0.94, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            <defs>
              <linearGradient id="preloader-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#35006F" />
                <stop offset="100%" stopColor="#F000D8" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(53, 0, 111, 0.12)"
              strokeWidth="1.5"
            />
            <circle
              cx="50"
              cy="50"
              r={RING_RADIUS}
              fill="none"
              stroke="url(#preloader-ring)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray={RING_LENGTH}
              strokeDashoffset={RING_LENGTH * (1 - progress / 100)}
            />
          </motion.svg>

          <svg
            viewBox="0 0 100 100"
            className="preloader-orbit absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r="48"
              fill="none"
              stroke="rgba(53, 0, 111, 0.22)"
              strokeWidth="0.75"
              strokeLinecap="round"
              strokeDasharray="1 6"
            />
          </svg>

          <motion.span
            className="font-display text-[1.7rem] leading-none tracking-[0.14em] text-brand-primary"
            initial={{ opacity: 0, filter: 'blur(6px)', scale: 0.92 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.05 }}
          >
            {profileData.monogram}
          </motion.span>
        </div>

        <motion.p
          className="mt-8 text-[0.6rem] font-semibold uppercase tracking-[0.44em] text-brand-muted"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.16 }}
        >
          {displayName}
        </motion.p>

        <motion.div
          className="mt-6 h-[2px] w-44 overflow-hidden rounded-full bg-brand-primary/15"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.22 }}
        >
          <div
            className="relative h-full w-full origin-left overflow-hidden rounded-full bg-gradient-to-r from-brand-primary to-brand-accent"
            style={{ transform: `scaleX(${progress / 100})` }}
          >
            <span className="preloader-sheen" aria-hidden="true" />
          </div>
        </motion.div>

        <p className="mt-3 text-[0.6rem] font-semibold tabular-nums tracking-[0.3em] text-brand-primary/55">
          {String(Math.round(progress)).padStart(3, '0')}
        </p>
      </motion.div>
    </motion.div>
  );
}
