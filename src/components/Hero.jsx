import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { profile } from '../data/profile.js'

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

function classFor(type) {
  return type === 'comment' ? 'text-faint' : 'text-accent'
}

function TerminalWindow() {
  const rootRef = useRef(null)
  const cursorRef = useRef(null)
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)
  const finished = reduce || done

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const lineEls = root.querySelectorAll('[data-line]')
    const spans = root.querySelectorAll('[data-chars]')

    if (reduce) {
      spans.forEach((s) => (s.style.visibility = 'visible'))
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setDone(true) })
      spans.forEach((span) => (span.style.visibility = 'hidden'))
      lineEls.forEach((line, i) => {
        const span = line.querySelector('[data-chars]')
        const chars = span.textContent
        tl.set(span, { visibility: 'visible' }, i * 0.35)
        const counter = { n: 0 }
        tl.to(
          counter,
          {
            n: chars.length,
            duration: Math.max(0.18, chars.length * 0.014),
            ease: 'none',
            onUpdate: () => {
              span.textContent = chars.slice(0, Math.round(counter.n))
            },
          },
          i * 0.35,
        )
      })
      // blinking cursor, runs until done
      gsap.to(cursorRef.current, {
        opacity: 0,
        repeat: -1,
        yoyo: true,
        duration: 0.5,
        ease: 'steps(1)',
      })
    }, root)
    return () => ctx.revert()
  }, [reduce])

  return (
    <div
      ref={rootRef}
      className="rounded-lg border border-line bg-surface shadow-2xl shadow-black/40"
      aria-label="Code terminal animation"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-faint">mattdevfx — bash</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-6 sm:text-sm">
        {TERMINAL_LINES.map((line, i) => (
          <div key={i} data-line className={classFor(line.type)}>
            <span data-chars>{line.text}</span>
            {i === TERMINAL_LINES.length - 1 && !finished && (
              <span ref={cursorRef} className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
            )}
          </div>
        ))}
        <div className="text-fg">
          <span className="text-accent">➜</span> <span className="text-faint">~/</span> {finished && (
            <span ref={cursorRef} className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          )}
        </div>
      </pre>
    </div>
  )
}

export function Hero() {
  const glowRef = useRef(null)
  const reduce = useReducedMotion()

  // parallax glow — pointer-driven, single layer, transform only
  useEffect(() => {
    if (reduce) return
    const glow = glowRef.current
    if (!glow) return
    const onMove = (e) => {
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      gsap.to(glow, { x: x * 60, y: y * 40, duration: 0.6, ease: 'power2.out' })
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce])

  return (
    <div id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <img
            src={profile.avatarUrl}
            alt={`${profile.name}'s GitHub avatar`}
            width={72}
            height={72}
            loading="eager"
            className="rounded-lg border border-line-strong"
          />
          <p className="mt-6 font-mono text-xs tracking-[0.2em] text-accent">
            HI, I'M MATTHEW
          </p>
          <h1 className="mt-2 font-mono text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            Fullstack <span className="text-accent">.NET</span> Developer
            <span className="text-faint"> in the making</span>
          </h1>
          <p className="mt-5 max-w-xl text-muted">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-md border border-accent-deep bg-accent/10 px-4 py-2.5 font-mono text-sm text-accent transition-colors duration-150 hover:bg-accent/20"
            >
              view_projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-line-strong px-4 py-2.5 font-mono text-sm text-muted transition-colors duration-150 hover:border-fg hover:text-fg"
            >
              contact_me
            </a>
          </div>
        </motion.div>
        <div className="min-w-0">
          <TerminalWindow />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-faint transition-colors duration-150 hover:text-accent"
      >
        <ChevronDown size={20} className={reduce ? '' : 'animate-bounce'} />
      </a>
    </div>
  )
}

export default Hero
