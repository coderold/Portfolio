/**
 * Motion presets — non-component exports kept separate so
 * Reveal.jsx stays fast-refresh clean.
 */

/** Stagger delay: children at index i enter i*step seconds apart. */
export const staggerStep = (index, step = 0.06) => index * step

/** Hover-lift for cards: 150ms, transform-only. */
export const cardHover = {
  whileHover: { y: -4 },
  transition: { duration: 0.15, ease: 'easeOut' },
}

/** Standard colour/border hover (no scale), 150ms. */
export const hoverColors =
  'transition-colors duration-150'
