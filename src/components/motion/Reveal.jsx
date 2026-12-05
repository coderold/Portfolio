import { motion, useReducedMotion } from 'framer-motion'

/**
 * Scroll-triggered entrance wrapper.
 * Entrances: 200ms, transform/opacity only, disabled under
 * prefers-reduced-motion (renders content immediately, no shift).
 */

const DURATION = 0.5

export function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 20,
  once = true,
  className,
  ...rest
}) {
  const reduce = useReducedMotion()
  const Comp = motion[as] ?? motion.div

  if (reduce) {
    return (
      <Comp className={className} {...rest}>
        {children}
      </Comp>
    )
  }

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-12% 0px' }}
      transition={{ duration: DURATION, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  )
}
