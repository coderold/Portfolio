import { useState, useCallback } from 'react'
import { Loader } from './components/motion/Loader.jsx'
import { Nav } from './components/Nav.jsx'
import { Hero } from './components/Hero.jsx'
import { About } from './components/About.jsx'
import { Skills } from './components/Skills.jsx'
import { Projects } from './components/Projects.jsx'
import { Activity } from './components/Activity.jsx'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  const handleDone = useCallback(() => setReady(true), [])

  return (
    <>
      <Loader onDone={handleDone} />
      <Nav />
      <main id="main-content">
        <Hero ready={ready} />
        <About />
        <Skills />
        <Projects />
        <Activity />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
