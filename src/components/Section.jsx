import { Reveal } from './motion/Reveal.jsx'

/**
 * Section shell: consistent anchor target, kicker, title,
 * and deliberate width/padding variation per section kind.
 *
 * width: 'prose' (max-w-3xl) | 'wide' (max-w-5xl) | 'grid' (max-w-6xl)
 * pad:   'lg' (py-16) | 'md' (py-12)
 */
export function Section({ id, kicker, title, lead, width = 'wide', pad = 'lg', dark = false, alt = false, children }) {
  const widthClass = {
    prose: 'max-w-3xl',
    wide: 'max-w-5xl',
    grid: 'max-w-6xl',
  }[width]

  const padClass = pad === 'md' ? 'py-10 sm:py-12' : 'py-12 sm:py-16'
  const bgClass = dark 
    ? (alt ? 'bg-[#0f0f0e]' : 'bg-[#141413]')
    : 'bg-[#EDEAE3]'
  const headingColor = dark ? '#F4F2EC' : '#141413'

  return (
    <section id={id} className={`${bgClass} ${padClass}`}>
      <div className={`mx-auto px-5 sm:px-8 ${widthClass}`}>
        <Reveal>
          <p
            className="mb-2"
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              fontSize: '12px',
              letterSpacing: '0.15em',
              color: '#C2410C',
            }}
          >
            {kicker}
          </p>
          <h2
            className="mb-3"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              color: headingColor,
              fontSize: 'clamp(24px, 3vw, 32px)',
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </h2>
          {lead ? (
            <p
              className="max-w-prose mb-6 sm:mb-8"
              style={{ color: '#8A877D', fontFamily: 'var(--font-sans)' }}
            >
              {lead}
            </p>
          ) : (
            <div className="mb-6 sm:mb-8" />
          )}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export default Section
