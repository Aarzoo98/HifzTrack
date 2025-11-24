// client/src/animations/motionVariants.js
// Shared framer-motion variants used across the site.
// Tweak durations/eases here to affect all components.

export const ease = [0.2, 0.8, 0.2, 1];

export const staggerContainer = {
  hidden: {},
  visible: (delay = 0) => ({
    transition: {
      staggerChildren: 0.16,
      delayChildren: delay,
    },
  }),
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

export const smallFadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease },
  },
};

export const slideLeft = {
  hidden: { opacity: 0, x: -30, scale: 0.98 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.6, ease },
  },
};

export const slideRight = {
  hidden: { opacity: 0, x: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.6, ease },
  },
};

export const simpleScaleIn = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
};

// Footer / big-block parent
export const footerParent = {
  hidden: { opacity: 0, y: 24, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease,
      staggerChildren: 0.18,
    },
  },
};

export const footerChild = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

// small helper for hover micro-interactions
export const hoverLift = {
  whileHover: { y: -4, scale: 1.02 },
  whileTap: { scale: 0.995 },
};

// export const hoverScale = {
//   whileHover: { scale: 1.03 },
//   whileTap: { scale: 0.98 },
// };