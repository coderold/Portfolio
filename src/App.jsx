import { Nav } from './components/Nav.jsx'
import { Hero } from './components/Hero.jsx'
import { About } from './components/About.jsx'
import { Skills } from './components/Skills.jsx'
import { Projects } from './components/Projects.jsx'
import { Activity } from './components/Activity.jsx'
import { Footer } from './components/Footer.jsx'

// Contact section arrives in Task 7; everything else is live content.

export default function App() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Activity />
      </main>
      <Footer />
    </>
  )
}
