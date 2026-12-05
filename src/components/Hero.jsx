import { profile } from '../data/profile.js'

export function Hero() {
  return (
    /*
     * The outer div is exactly 100dvh (falls back to 100vh).
     * paddingTop = nav height (56px).
     * flex-col lets the photo grow to fill whatever remains after the bottom strip.
     */
    <div
      id="top"
      className="relative bg-[#EDEAE3] flex flex-col"
      style={{ height: '100dvh', minHeight: '100vh', paddingTop: '56px' }}
    >
      {/* Photo + name — flex-1 so it takes all space above the bottom strip */}
      <div className="relative w-full flex-1 min-h-0">

        {/* Desktop */}
        <div className="hidden lg:flex relative h-full">
          {/* Photo: right 55%, full height, top-cropped inward */}
          <div className="absolute top-0 right-0 h-full" style={{ width: '55%' }}>
            <img
              src={profile.avatarUrl}
              alt="Matthew Molina"
              className="w-full h-full object-cover"
              style={{ objectPosition: '50% 18%', filter: 'grayscale(1) contrast(1.25) brightness(1.05)' }}
            />
          </div>

          {/* Name: absolute bottom-left over photo */}
          <div
            className="absolute bottom-0 left-0 z-10 select-none"
            style={{
              paddingLeft: '32px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(64px, 10.5vw, 160px)',
              letterSpacing: '-0.04em',
              color: '#C2410C',
              textTransform: 'uppercase',
              lineHeight: '0.82',
            }}
          >
            <div>MATTHEW</div>
            <div>MOLINA</div>
          </div>
        </div>

        {/* Mobile: photo full width fills the flex-1 space */}
        <div className="lg:hidden relative h-full" style={{ minHeight: '260px' }}>
          <img
            src={profile.avatarUrl}
            alt="Matthew Molina"
            className="w-full h-full object-cover"
            style={{ objectPosition: '50% 18%', filter: 'grayscale(1) contrast(1.25) brightness(1.05)' }}
          />
          <div
            className="absolute bottom-0 left-0 z-10 select-none"
            style={{
              paddingLeft: '20px',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 'clamp(40px, 13.5vw, 76px)',
              letterSpacing: '-0.04em',
              color: '#C2410C',
              textTransform: 'uppercase',
              lineHeight: '0.82',
            }}
          >
            <div>MATTHEW</div>
            <div>MOLINA</div>
          </div>
        </div>
      </div>

      {/* Bottom strip — fixed height, never pushes outside viewport */}
      <div
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1.5 shrink-0"
        style={{ padding: '14px 32px' }}
      >
        <div className="flex items-center gap-5">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 transition-colors duration-150 hover:text-[#C2410C]"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '13px', color: '#141413' }}
          >
            LinkedIn
          </a>
        </div>

        <div className="text-left lg:text-right">
          <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '13px', color: '#C2410C' }}>
            // Fullstack .NET Developer
          </p>
          <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: '12px', color: '#8A877D', marginTop: '1px' }}>
            Backends that build games.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Hero
