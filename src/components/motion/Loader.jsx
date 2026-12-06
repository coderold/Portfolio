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

export function Loader({ onDone }) {
  const overlayRef = useRef(null)
  const textRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) {
      onDone()
      return
    }

    const overlay = overlayRef.current
    const textEl = textRef.current
    if (!overlay || !textEl) return

    // Prevent body scroll during loader
    document.body.style.overflow = 'hidden'

    let raf
    const start = performance.now()
    const charDuration = 60   // ms per character
    const holdAfter = 300     // ms hold when done typing
    const totalType = NAME.length * charDuration

    // Type-on animation via rAF (no GSAP needed for simple text counter)
    function tick(now) {
      const elapsed = now - start
      const charsShown = Math.min(NAME.length, Math.floor(elapsed / charDuration))
      textEl.textContent = NAME.slice(0, charsShown)

      if (charsShown < NAME.length) {
        raf = requestAnimationFrame(tick)
      } else {
        // Hold, then wipe overlay up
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
        ref={textRef}
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 'clamp(28px, 5vw, 56px)',
          letterSpacing: '-0.03em',
          color: '#141413',
          minWidth: '10ch',   // prevent layout jump as chars appear
        }}
      />
    </div>
  )
}
