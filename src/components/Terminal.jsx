import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'

const TERMINAL_LINES = [
  { text: '// mattdevfx.cs — the short version', type: 'comment' },
  { text: 'var matthew = new Developer', type: 'code' },
  { text: '{', type: 'code' },
  { text: '    Focus    = "ASP.NET Core + fullstack",', type: 'code' },
  { text: '    Language = "C# since day one",', type: 'code' },
  { text: '    Ships    = new [] { "backends", "games", "apps" },', type: 'code' },
  { text: '    Building = "Echoes of Bathala",', type: 'code' },
  { text: '};', type: 'code' },
]

function TerminalWindow() {
  const rootRef = useRef(null)
  const cursorRef = useRef(null)
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)
  const finished = reduce || done

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const spans = root.querySelectorAll('[data-chars]')

    if (reduce) {
      spans.forEach((s) => (s.style.visibility = 'visible'))
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setDone(true) })
      spans.forEach((span) => (span.style.visibility = 'hidden'))
      
      // Add initial delay before typing starts
      tl.to({}, { duration: 0.5 })
      
      TERMINAL_LINES.forEach((line, i) => {
        const span = root.querySelectorAll('[data-chars]')[i]
        if (!span) return
        const chars = span.textContent
        const baseDelay = 0.5 + i * 0.4 // Slower stagger between lines
        tl.set(span, { visibility: 'visible' }, baseDelay)
        const counter = { n: 0 }
        tl.to(
          counter,
          {
            n: chars.length,
            duration: Math.max(0.3, chars.length * 0.025), // Slower typing speed
            ease: 'none',
            onUpdate: () => {
              span.textContent = chars.slice(0, Math.round(counter.n))
            },
          },
          baseDelay,
        )
      })
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          opacity: 0,
          repeat: -1,
          yoyo: true,
          duration: 0.5,
          ease: 'steps(1)',
        })
      }
    }, root)
    return () => ctx.revert()
  }, [reduce])

  return (
    <div
      ref={rootRef}
      className="terminal-window border border-[#F4F2EC]/10 bg-[#1a1a19]"
      aria-label="Code terminal animation"
    >
      <div className="flex items-center gap-2 border-b border-[#F4F2EC]/10 px-3.5 py-2 sm:px-4 sm:py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs text-[#8A877D]" style={{ fontFamily: 'var(--font-mono)' }}>
          mattdevfx — bash
        </span>
      </div>
      <pre
        className="overflow-x-auto px-3.5 py-3.5 text-[11.5px] leading-5 sm:px-4 sm:py-4 sm:text-[13px] sm:leading-6 lg:text-[12.5px] xl:text-sm"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {TERMINAL_LINES.map((line, i) => (
          <div
            key={i}
            data-line
            style={{ color: line.type === 'comment' ? '#8A877D' : '#C2410C' }}
          >
            <span data-chars>{line.text}</span>
            {i === TERMINAL_LINES.length - 1 && !finished && (
              <span
                ref={cursorRef}
                className="ml-0.5 inline-block h-4 w-2 translate-y-0.5"
                style={{ background: '#C2410C' }}
              />
            )}
          </div>
        ))}
        <div style={{ color: '#F4F2EC' }}>
          <span style={{ color: '#C2410C' }}>➜</span>{' '}
          <span style={{ color: '#8A877D' }}>~/</span>{' '}
          {finished && (
            <span
              ref={cursorRef}
              className="ml-0.5 inline-block h-4 w-2 translate-y-0.5"
              style={{ background: '#C2410C' }}
            />
          )}
        </div>
      </pre>
    </div>
  )
}

export function Terminal() {
  return (
    <section id="terminal" className="w-full bg-[#141413] border-t border-[#F4F2EC]/10 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <p
            className="mb-8"
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              fontSize: '12px',
              letterSpacing: '0.15em',
              color: '#C2410C',
            }}
          >
            // SHELL
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <TerminalWindow />
        </Reveal>
      </div>
    </section>
  )
}

export default Terminal
