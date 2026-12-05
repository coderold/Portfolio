/**
 * Motion presets — non-component exports kept separate so
 * Reveal.jsx stays fast-refresh clean.
 */

/** Stagger delay: children at index i enter i*step seconds apart. */
export const staggerStep = (index, step = 0.08) => index * step

/** Subtle hover-lift for cards: shorter travel, smooth easing. */
export const cardHover = {
  whileHover: { y: -2, scale: 1.005 },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
}

/** Stronger lift for interactive cards */
export const cardHoverStrong = {
  whileHover: { y: -4, scale: 1.01 },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
}

/** Subtle scale pulse on hover */
export const scalePulse = {
  whileHover: { scale: 1.02 },
  transition: { duration: 0.25, ease: 'easeOut' },
}

/** Slide in from left */
export const slideLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-12% 0px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

/** Slide in from right */
export const slideRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-12% 0px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

/** Fade scale entrance */
export const fadeScale = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: '-12% 0px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

/** Standard colour/border hover (no scale), 150ms. */
export const hoverColors = 'transition-colors duration-150'
