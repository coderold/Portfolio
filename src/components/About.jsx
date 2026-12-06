import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { GraduationCap, Building2 } from 'lucide-react'
import { profile } from '../data/profile.js'
import { getSnapshot } from '../data/get-snapshot.js'
import { Reveal } from './motion/Reveal.jsx'

// ─── Stat counter ────────────────────────────────────────────────────────────

function Counter({ value, suffix, label }) {
  const numRef = useRef(null)
  const inView = useInView(numRef, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(() => (reduce ? value : 0))

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, value, {
      duration: 0.6,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value, reduce])

  return (
    <div ref={numRef} className="border-l-2 pl-4" style={{ borderColor: '#C2410C' }}>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '28px', color: '#F4F2EC' }}>
        {display}
        {suffix && <span style={{ color: '#C2410C' }}>{suffix}</span>}
      </p>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: '#8A877D', marginTop: '2px' }}>
        {label}
      </p>
    </div>
  )
}

// ─── Terminal window (GSAP typing) ───────────────────────────────────────────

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

    // Hide all chars upfront so nothing flashes before the animation starts
    spans.forEach((s) => (s.style.visibility = 'hidden'))

    let ctx

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        observer.disconnect()

        ctx = gsap.context(() => {
          const tl = gsap.timeline({ onComplete: () => setDone(true) })
          TERMINAL_LINES.forEach((line, i) => {
            const span = root.querySelectorAll('[data-chars]')[i]
            if (!span) return
            const chars = span.textContent
            tl.set(span, { visibility: 'visible' }, i * 0.35)
            const counter = { n: 0 }
            tl.to(counter, {
              n: chars.length,
              duration: Math.max(0.18, chars.length * 0.014),
              ease: 'none',
              onUpdate: () => { span.textContent = chars.slice(0, Math.round(counter.n)) },
            }, i * 0.35)
          })
          if (cursorRef.current) {
            gsap.to(cursorRef.current, { opacity: 0, repeat: -1, yoyo: true, duration: 0.5, ease: 'steps(1)' })
          }
        }, root)
      },
      // Start typing once the top of the terminal is 20% into the viewport
      { rootMargin: '-20% 0px' }
    )

    observer.observe(root)

    return () => {
      observer.disconnect()
      ctx?.revert()
    }
  }, [reduce])

  return (
    <div
      ref={rootRef}
      className="terminal-window border"
      style={{ borderColor: 'rgba(244,242,236,0.1)', backgroundColor: '#1a1a19' }}
      aria-label="Code terminal animation"
    >
      <div className="flex items-center gap-2 border-b px-4 py-2.5" style={{ borderColor: 'rgba(244,242,236,0.1)' }}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs" style={{ fontFamily: 'var(--font-mono)', color: '#8A877D' }}>
          mattdevfx — bash
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 text-[13px] leading-6" style={{ fontFamily: 'var(--font-mono)' }}>
        {TERMINAL_LINES.map((line, i) => (
          <div key={i} data-line style={{ color: line.type === 'comment' ? '#8A877D' : '#C2410C' }}>
            <span data-chars>{line.text}</span>
            {i === TERMINAL_LINES.length - 1 && !finished && (
              <span ref={cursorRef} className="ml-0.5 inline-block h-4 w-2 translate-y-0.5" style={{ background: '#C2410C' }} />
            )}
          </div>
        ))}
        <div style={{ color: '#F4F2EC' }}>
          <span style={{ color: '#C2410C' }}>➜</span>{' '}
          <span style={{ color: '#8A877D' }}>~/</span>{' '}
          {finished && (
            <span ref={cursorRef} className="ml-0.5 inline-block h-4 w-2 translate-y-0.5" style={{ background: '#C2410C' }} />
          )}
        </div>
      </pre>
    </div>
  )
}

// ─── Combined About + Terminal section ───────────────────────────────────────

export function About() {
  const [snapshot, setSnapshot] = useState(null)

  useEffect(() => {
    let cancelled = false
    getSnapshot().then((s) => { if (!cancelled) setSnapshot(s) })
    return () => { cancelled = true }
  }, [])

  const stats = [
    { value: snapshot?.profile?.publicRepos ?? 38, suffix: '+', label: 'public repos' },
    { value: snapshot?.languages?.length ?? 12, suffix: '', label: 'languages' },
    {
      value: snapshot?.profile?.yearContributions ?? snapshot?.profile?.totalCommits ?? 400,
      suffix: '+',
      label: 'contributions this year',
    },
    { value: 4, suffix: 'th yr', label: 'CS, STI College' },
  ]

  return (
    <section id="about" className="w-full" style={{ backgroundColor: '#141413' }}>
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-16 sm:py-20">

        {/* // INTRO label */}
        <Reveal>
          <p className="mb-6" style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '12px', letterSpacing: '0.15em', color: '#C2410C' }}>
            // INTRO
          </p>
        </Reveal>

        {/* Large statement */}
        <Reveal delay={0.04}>
          <h2 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 'clamp(28px, 3.8vw, 50px)', color: '#F4F2EC', lineHeight: 1.1, maxWidth: '48rem' }}>
            4th-year CS student who builds{' '}
            <span style={{ color: '#C2410C' }}>C# backends and the games that run on them.</span>
          </h2>
        </Reveal>

        {/* Sub-statement */}
        <Reveal delay={0.07}>
          <p className="mt-4" style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: 'clamp(15px, 1.4vw, 18px)', color: '#8A877D', maxWidth: '38rem', lineHeight: 1.6 }}>
            ASP.NET Core since day one, shipping both the server and the client.
          </p>
        </Reveal>

        {/* Supporting paragraph */}
        <Reveal delay={0.1}>
          <p className="mt-4" style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '14px', color: '#8A877D', maxWidth: '30rem', lineHeight: 1.65, opacity: 0.7 }}>
            Currently building Echoes of Bathala, a Unity MMORPG with a bare-metal multiplayer
            backend, while writing the fullstack .NET services underneath it.
          </p>
        </Reveal>

        {/* Education + startup cards */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 max-w-xl">
            <div className="flex items-start gap-3 border p-4" style={{ borderColor: 'rgba(244,242,236,0.1)' }}>
              <GraduationCap size={16} className="mt-0.5 shrink-0" style={{ color: '#C2410C' }} />
              <div>
                <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '13px', color: '#F4F2EC' }}>
                  {profile.education.degree} · {profile.education.year}
                </p>
                <p style={{ fontSize: '12px', color: '#8A877D' }}>{profile.education.school}</p>
              </div>
            </div>
            <a
              href={profile.links.startup}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 border p-4 transition-colors duration-150"
              style={{ borderColor: 'rgba(244,242,236,0.1)' }}
            >
              <Building2 size={16} className="mt-0.5 shrink-0" style={{ color: '#C2410C' }} />
              <div>
                <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '13px', color: '#F4F2EC' }}>
                  Co-founder · projectechoes.studio
                </p>
                <p style={{ fontSize: '12px', color: '#8A877D' }}>Thesis-turned-startup</p>
              </div>
            </a>
          </div>
        </Reveal>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4 max-w-xl">
          {stats.map((s) => (
            <Counter key={s.label} {...s} />
          ))}
        </div>

        {/* view_projects button */}
        <Reveal delay={0.14}>
          <div className="mt-10 flex justify-start">
            <a
              href="#projects"
              className="inline-block border px-6 py-3 text-sm transition-colors duration-150 hover:bg-[#F4F2EC] hover:text-[#141413]"
              style={{ borderColor: '#F4F2EC', borderRadius: 0, fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '14px', color: '#F4F2EC' }}
            >
              view_projects
            </a>
          </div>
        </Reveal>

        {/* Divider */}
        <div className="mt-14 mb-12 border-t" style={{ borderColor: 'rgba(244,242,236,0.08)' }} />

        {/* // SHELL label + terminal */}
        <Reveal>
          <p className="mb-6" style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '12px', letterSpacing: '0.15em', color: '#C2410C' }}>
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

export default About
