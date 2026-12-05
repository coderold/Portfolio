import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'about', label: './about' },
  { id: 'skills', label: './skills' },
  { id: 'projects', label: './projects' },
  { id: 'activity', label: './github' },
  { id: 'contact', label: './contact' },
]

const SPY_SECTIONS = ['about', 'skills', 'projects', 'activity', 'contact']

export function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    SPY_SECTIONS.forEach((id) => {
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

  // Track when we enter dark sections (About and below)
  useEffect(() => {
    const aboutSection = document.getElementById('about')
    if (!aboutSection) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // If About section top is within 100px of viewport top, go dark
          if (entry.boundingClientRect.top <= 100) {
            setDark(true)
          } else {
            setDark(false)
          }
        }
      },
      { threshold: [0, 0.1, 0.5, 1], rootMargin: '-56px 0px 0px 0px' }
    )

    observer.observe(aboutSection)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const mq = window.matchMedia('(min-width: 1024px)')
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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? dark
            ? 'border-b border-[#F4F2EC]/10 bg-[#141413]/95 backdrop-blur-sm'
            : 'border-b border-[#D4D0C8] bg-[#EDEAE3]/95 backdrop-blur-sm'
          : 'border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-7xl items-center justify-between px-12"
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="text-sm font-medium transition-colors duration-300 group"
          style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
        >
          <span className={dark ? 'text-[#F4F2EC]' : 'text-[#141413]'}>mattdevfx</span>
          <span className="text-[#C2410C] group-hover:text-[#C2410C]/80 transition-colors duration-300">.me</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`text-sm underline-offset-4 transition-colors duration-300 ${
                  active === id
                    ? 'text-[#C2410C]'
                    : dark
                    ? 'text-[#F4F2EC] hover:underline'
                    : 'text-[#141413] hover:underline'
                }`}
                style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden flex flex-col gap-1.5 p-2 transition-colors duration-300 ${dark ? 'text-[#F4F2EC]' : 'text-[#141413]'}`}
        >
          {open ? (
            <>
              <span className={`block h-px w-5 rotate-45 translate-y-[8.5px] transition-all duration-150 ${dark ? 'bg-[#141413]' : 'bg-[#F4F2EC]'}`} />
              <span className={`block h-px w-5 opacity-0 transition-opacity duration-150 ${dark ? 'bg-[#141413]' : 'bg-[#F4F2EC]'}`} />
              <span className={`block h-px w-5 -rotate-45 -translate-y-[8.5px] transition-all duration-150 ${dark ? 'bg-[#141413]' : 'bg-[#F4F2EC]'}`} />
            </>
          ) : (
            <>
              <span className={`block h-px w-5 transition-all duration-300 ${dark ? 'bg-[#F4F2EC]' : 'bg-[#141413]'}`} />
              <span className={`block h-px w-5 transition-all duration-300 ${dark ? 'bg-[#F4F2EC]' : 'bg-[#141413]'}`} />
              <span className={`block h-px w-5 transition-all duration-300 ${dark ? 'bg-[#F4F2EC]' : 'bg-[#141413]'}`} />
            </>
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="lg:hidden min-h-screen bg-[#141413] px-8 py-10 flex flex-col"
        >
          <ul className="flex flex-col gap-6 flex-1">
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                  className={`block text-2xl font-medium transition-colors duration-150 ${
                    active === id ? 'text-[#C2410C]' : 'text-[#F4F2EC]'
                  }`}
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 pt-8 border-t border-[#F4F2EC]/20">
            <a
              href="#projects"
              onClick={() => setOpen(false)}
              className="inline-block border border-[#F4F2EC] px-6 py-3 text-sm text-[#F4F2EC] transition-colors duration-150 hover:bg-[#F4F2EC] hover:text-[#141413]"
              style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, borderRadius: 0 }}
            >
              view_projects
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Nav
