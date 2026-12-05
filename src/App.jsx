import { Nav } from './components/Nav.jsx'
import { Hero } from './components/Hero.jsx'
import { About } from './components/About.jsx'
import { Skills } from './components/Skills.jsx'
import { Projects } from './components/Projects.jsx'
import { Activity } from './components/Activity.jsx'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main-content" className="pt-16">
        <Hero />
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
