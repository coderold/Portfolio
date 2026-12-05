import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const SECTIONS = [
  { id: 'about', label: 'about' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'activity', label: 'github' },
  { id: 'contact', label: 'contact' },
]

export function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on Escape or when resizing up to desktop nav
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const mq = window.matchMedia('(min-width: 768px)')
    const onMediaChange = (e) => {
      if (e.matches) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    mq.addEventListener('change', onMediaChange)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      mq.removeEventListener('change', onMediaChange)
    }
  }, [open])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b bg-ink/90 backdrop-blur-md transition-colors duration-150 ${
        scrolled || open ? 'border-line' : 'border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-mono text-sm font-bold tracking-tight text-fg"
        >
          matt<span className="text-accent">devfx</span>
          <span className="text-faint">.me</span>
        </a>

        {/* Desktop & tablet links */}
        <ul className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`rounded-md px-2.5 py-1.5 font-mono text-sm transition-colors duration-150 lg:px-3 ${
                  active === id
                    ? 'text-accent'
                    : 'text-muted hover:text-fg'
                }`}
              >
                <span className="text-faint">./</span>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="ml-2 rounded-md border border-accent-deep bg-accent/10 px-3 py-1.5 font-mono text-sm text-accent hover:bg-accent/20 transition-colors duration-150"
            >
              hire_me
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-md p-2 text-fg hover:bg-surface transition-colors duration-150"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-ink px-5 py-3"
        >
          <ul className="flex flex-col">
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-2.5 font-mono text-sm ${
                    active === id ? 'text-accent' : 'text-muted'
                  }`}
                >
                  <span className="text-faint">./</span>
                  {label}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-line pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-md border border-accent-deep bg-accent/10 px-3 py-2.5 font-mono text-sm text-accent text-center"
              >
                hire_me
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Nav
