import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile.js'

/**
 * Hero section entrance — plays after the Loader fires onDone().
 *
 * Desktop stagger (all relative to `ready` becoming true):
 *   0.00s  photo slides in from right + fades
 *   0.10s  "MATTHEW" drops in from above
 *   0.22s  "MOLINA"  drops in from above
 *   0.34s  bottom bar (links + tagline) rises up
 *
 * Mobile stagger:
 *   0.00s  background photo fades in
 *   0.10s  "MATTHEW" drops in
 *   0.22s  "MOLINA"  drops in
 *   0.34s  role text rises up
 *   0.44s  links rise up
 *   0.52s  accent bar rises up
 *
 * Reduced motion: everything renders at rest immediately.
 */

const EASE = [0.22, 1, 0.36, 1]

function fade(delay = 0, extraY = 0) {
  return {
    initial: { opacity: 0, y: extraY },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  }
}

function slideX(delay = 0) {
  return {
    initial: { opacity: 0, x: 48 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  }
}

export function Hero({ ready }) {
  const reduce = useReducedMotion()

  // When reduced motion or loader not done yet, keep things invisible until ready
  const animate = ready || reduce ? 'animate' : 'initial'

  return (
    <div id="top" className="relative bg-[#EDEAE3]" style={{ paddingTop: '56px' }}>

      {/* ── Desktop ─────────────────────────────────────────────────────── */}
      <div
        className="hidden lg:flex lg:flex-col"
        style={{ height: 'calc(100dvh - 56px)', minHeight: 'calc(100vh - 56px)' }}
      >
        <div className="relative w-full flex-1 min-h-0">

          {/* Photo — slides in from the right */}
          <motion.div
            className="absolute top-0 right-0 h-full"
            style={{ width: '55%' }}
            initial={{ opacity: 0, x: 48 }}
            animate={animate}
            variants={{ animate: { opacity: 1, x: 0 } }}
            transition={{ duration: 0.9, delay: 0, ease: EASE }}
          >
            <img
              src={profile.avatarUrl}
              alt="Matthew Molina"
              className="w-full h-full object-cover"
              style={{
                objectPosition: '50% 18%',
                filter: 'grayscale(1) contrast(1.25) brightness(1.05)',
                opacity: 0.8,
              }}
            />
          </motion.div>

          {/* Name — each word drops in from above with stagger */}
          <div
            className="absolute bottom-0 left-0 z-10 select-none"
            style={{
              paddingLeft: '32px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(64px, 10.5vw, 160px)',
              letterSpacing: '-0.04em',
              color: '#C2410C',
              textTransform: 'uppercase',
              lineHeight: '0.82',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={animate}
              variants={{ animate: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            >
              MATTHEW
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={animate}
              variants={{ animate: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.7, delay: 0.22, ease: EASE }}
            >
              MOLINA
            </motion.div>
          </div>
        </div>

        {/* Bottom bar — rises up */}
        <motion.div
          className="flex items-center justify-between gap-4 shrink-0"
          style={{ padding: '14px 32px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={animate}
          variants={{ animate: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, delay: 0.34, ease: EASE }}
        >
          <div className="flex items-center gap-5">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
            >
              LinkedIn
            </a>
          </div>

          <div className="text-right">
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '13px', color: '#C2410C' }}>
              // Fullstack .NET Developer
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '12px', color: '#8A877D', marginTop: '1px' }}>
              Building systems. Shipping features. Solving problems.
            </p>
          </div>
        </motion.div>
      </div>

      {/* ── Mobile ──────────────────────────────────────────────────────── */}
      <div className="lg:hidden relative overflow-hidden">

        {/* Background photo */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={animate}
          variants={{ animate: { opacity: 0.12 } }}
          transition={{ duration: 1, delay: 0, ease: 'easeOut' }}
          style={{
            background: `linear-gradient(to bottom, rgba(237,234,227,0) 0%, rgba(237,234,227,0.4) 40%, rgba(237,234,227,1) 100%)`,
          }}
        >
          <img
            src={profile.avatarUrl}
            alt=""
            className="w-full h-full object-cover"
            style={{ objectPosition: '50% 20%', filter: 'grayscale(1) contrast(1.1)', transform: 'scale(1.1)' }}
          />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 px-5 py-8">
          <h1
            className="select-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(52px, 15vw, 80px)',
              letterSpacing: '-0.04em',
              color: '#C2410C',
              textTransform: 'uppercase',
              lineHeight: '0.82',
              textShadow: '0 2px 20px rgba(237,234,227,0.8)',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -32 }}
              animate={animate}
              variants={{ animate: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            >
              MATTHEW
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -32 }}
              animate={animate}
              variants={{ animate: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.65, delay: 0.22, ease: EASE }}
            >
              MOLINA
            </motion.div>
          </h1>

          <motion.div
            className="mt-6 max-w-xs"
            initial={{ opacity: 0, y: 20 }}
            animate={animate}
            variants={{ animate: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, delay: 0.34, ease: EASE }}
          >
            <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '14px', color: '#141413', letterSpacing: '0.01em' }}>
              // Fullstack .NET Developer
            </p>
            <p className="mt-2" style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '14px', color: '#8A877D', lineHeight: 1.5 }}>
              Building systems. Shipping features. Solving problems.
            </p>
          </motion.div>

          <motion.div
            className="flex items-center gap-5 mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={animate}
            variants={{ animate: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, delay: 0.44, ease: EASE }}
          >
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
            >
              LinkedIn
            </a>
          </motion.div>

          <motion.div
            className="mt-8 h-1 bg-[#C2410C]"
            style={{ width: '80px', opacity: 0.6 }}
            initial={{ opacity: 0, y: 12 }}
            animate={animate}
            variants={{ animate: { opacity: 0.6, y: 0 } }}
            transition={{ duration: 0.5, delay: 0.52, ease: EASE }}
          />
        </div>
      </div>
    </div>
  )
}

export default Hero
