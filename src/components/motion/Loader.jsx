import { useEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

/**
 * Full-screen intro loader.
 *
 * Sequence (normal motion):
 *  0.0s  — overlay visible, name types in character-by-character
 *  ~1.4s — name fully typed, hold 0.3s
 *  ~1.7s — overlay wipes upward off screen
 *  ~2.1s — onDone() fires → hero entrance begins
 *
 * Reduced motion: onDone() fires immediately on mount.
 */

const NAME = 'mattdevfx.me'
const SPLIT = 'mattdevfx'.length // characters before .me

export function Loader({ onDone }) {
  const overlayRef = useRef(null)
  const baseRef = useRef(null)
  const accentRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) {
      onDone()
      return
    }

    const overlay = overlayRef.current
    const baseEl = baseRef.current
    const accentEl = accentRef.current
    if (!overlay || !baseEl || !accentEl) return

    // Prevent body scroll during loader
    document.body.style.overflow = 'hidden'

    let raf
    const start = performance.now()
    const charDuration = 60  // ms per character
    const holdAfter = 300    // ms hold when done typing

    function tick(now) {
      const elapsed = now - start
      const charsShown = Math.min(NAME.length, Math.floor(elapsed / charDuration))

      const basePart = NAME.slice(0, Math.min(charsShown, SPLIT))
      const accentPart = charsShown > SPLIT ? NAME.slice(SPLIT, charsShown) : ''

      baseEl.textContent = basePart
      accentEl.textContent = accentPart

      if (charsShown < NAME.length) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          animate(
            overlay,
            { y: '-100%' },
            {
              duration: 0.55,
              ease: [0.76, 0, 0.24, 1],
              onComplete: () => {
                document.body.style.overflow = ''
                onDone()
              },
            }
          )
        }, holdAfter)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = ''
    }
  }, [reduce, onDone])

  if (reduce) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#EDEAE3',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Accent line — left edge */}
      <span
        style={{
          position: 'absolute',
          left: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          width: '3px',
          height: '48px',
          backgroundColor: '#C2410C',
        }}
      />

      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 'clamp(28px, 5vw, 56px)',
          letterSpacing: '-0.03em',
          minWidth: '10ch',
        }}
      >
        <span ref={baseRef} style={{ color: '#141413' }} />
        <span ref={accentRef} style={{ color: '#C2410C' }} />
      </p>
    </div>
  )
}
