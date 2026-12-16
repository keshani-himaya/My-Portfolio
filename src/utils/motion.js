/**
 * Shared Framer Motion animation presets.
 * Strictly GPU-composited (opacity & transform) with graceful reduced-motion support.
 */
export const EASE_PREMIUM = [0.22, 1, 0.36, 1];

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: EASE_PREMIUM,
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: EASE_PREMIUM,
    },
  },
};

export const viewportSettings = {
  once: true,
  amount: 0.12,
};
