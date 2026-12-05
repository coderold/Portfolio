import { useEffect, useState } from 'react'
import { Nav } from './components/Nav.jsx'
import { Hero } from './components/Hero.jsx'
import { About } from './components/About.jsx'
import { Skills } from './components/Skills.jsx'
import { Footer } from './components/Footer.jsx'
import { Section } from './components/Section.jsx'
import { Reveal } from './components/motion/Reveal.jsx'
import { staggerStep } from './components/motion/motion-presets.js'
import { profile } from './data/profile.js'
import { getSnapshot } from './data/get-snapshot.js'

// Sections fill in with real content in Tasks 4–7.

function SnapshotPreview() {
  const [snapshot, setSnapshot] = useState(null)
  useEffect(() => {
    getSnapshot().then(setSnapshot)
  }, [])

  return (
    <ul className="grid gap-2">
      {(snapshot?.repos ?? []).slice(0, 6).map((repo, i) => (
        <Reveal as="li" key={repo.name} delay={staggerStep(i)} className="rounded-lg border border-line bg-surface px-4 py-3">
          <span className="font-mono text-sm text-fg">{repo.name}</span>
          <span className="font-mono text-xs text-faint ml-2">{repo.language}</span>
        </Reveal>
      ))}
    </ul>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Hero />
        <About />
        <Skills />
        <Section id="projects" kicker="03 · shipped" title="Projects" width="grid">
          <div className="rounded-lg border border-line bg-surface p-4 font-mono text-sm text-muted">
            Projects land in Task 5.
          </div>
        </Section>
        <Section id="activity" kicker="04 · live" title="GitHub Activity" width="wide" pad="md">
          <SnapshotPreview />
        </Section>
        <Section id="contact" kicker="05 · ping" title="Contact" width="prose">
          <Reveal>
            <p className="text-muted">
              {profile.links.email} · {profile.links.linkedin}
            </p>
          </Reveal>
        </Section>
      </main>
      <Footer />
    </>
  )
}
