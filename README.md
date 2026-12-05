# mattdevfx.me — Portfolio

Personal portfolio for Matthew Molina ([@coderold](https://github.com/coderold)).  
Live at **[mattdevfx.me](https://mattdevfx.me)**.

---

## Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4** (custom dark theme tokens, no component library)
- **Framer Motion** — scroll reveals, stagger, hover-lift
- **GSAP** — hero terminal typing sequence + parallax glow
- **JetBrains Mono Variable** + **Inter Variable** (self-hosted via fontsource)
- Deployed on **Vercel**, domain on **Namecheap**

---

## Development

```bash
npm install
npm run dev        # start dev server on http://localhost:5173
npm run build      # fetch GitHub snapshot + production build
npm run fetch:github  # update GitHub snapshot only (no build)
```

> **Node requirement:** Vite 8 requires Node 20+. If you're on Node 18 the build still
> works via `node scripts/build.mjs` (the sandbox polyfill) but `npm run dev` won't start.
> Use `nvm use 22` or install Node 22 for normal dev.

---

## Sections

| Section | File | Notes |
|---------|------|-------|
| Hero | `src/components/Hero.jsx` | GSAP terminal, Framer entry, parallax glow |
| About | `src/components/About.jsx` | Bio, animated stat counters |
| Skills | `src/components/Skills.jsx` | .NET track dominant panel + masonry groups |
| Projects | `src/components/Projects.jsx` | Flagship (EoB) + 5 featured cards |
| Activity | `src/components/Activity.jsx` | Live GitHub repos + language bars |
| Contact | `src/components/Contact.jsx` | Email, GitHub, LinkedIn, CV download |

---

## Content updates

### Update the bio or contact info
Edit `src/data/profile.js` — name, tagline, about paragraphs, links.

### Add or change featured projects
Edit `src/data/curated-projects.js`.  
`flagshipProject` = the big Echoes of Bathala panel.  
`featuredProjects` = the five-card grid below it.

### Update skills
Edit `src/data/skills.js`. Set `weight: 'core'` on the group that gets the dominant panel.

### Add/update your resume
Drop the new PDF at `public/resume.pdf`. The "Download CV" button links directly to it.

---

## GitHub Activity strip

The activity section is populated at **build time** by `scripts/fetch-github.js`:

```bash
npm run fetch:github   # run manually to refresh
npm run build          # runs the fetch automatically before building
```

The script writes `src/data/github-snapshot.json`. If the GitHub API is unreachable
(rate-limited, offline), the build falls back to the committed snapshot in
`src/data/github-fallback.js` — the site always has real data to show.

To update the committed fallback manually:

```bash
npm run fetch:github
# commit the updated src/data/github-snapshot.json
```

---

## Deploy

### Vercel (auto-deploy on push)

The `vercel.json` at the root configures the build. Connect the repo in the Vercel
dashboard and it handles everything. The build command is:

```
node scripts/fetch-github.js && npx vite build
```

### Domain (Namecheap → Vercel)

In Namecheap **Advanced DNS**:

| Type | Host | Value |
|------|------|-------|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

Add `mattdevfx.me` and `www.mattdevfx.me` in Vercel → Settings → Domains.
Vercel provisions the HTTPS certificate automatically.

---

## Project structure

```
Portfolio/
├── public/
│   ├── favicon.svg          # terminal-green ❯M favicon
│   ├── resume.pdf           # CV — replace to update
│   └── icons.svg
├── scripts/
│   ├── fetch-github.js      # build-time GitHub snapshot fetcher
│   ├── build.mjs            # Node 18 polyfill wrapper for vite build
│   ├── loader.mjs           # ESM loader shim (node:util polyfill)
│   ├── polyfill-util.mjs    # adds styleText/parseEnv for Node 18
│   └── preload.mjs          # CustomEvent polyfill for Node 18
├── src/
│   ├── components/
│   │   ├── motion/
│   │   │   ├── Reveal.jsx           # scroll-triggered entrance wrapper
│   │   │   └── motion-presets.js    # stagger, hover helpers
│   │   ├── About.jsx
│   │   ├── Activity.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Nav.jsx
│   │   ├── Projects.jsx
│   │   ├── Section.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── curated-projects.js      # hand-maintained project entries
│   │   ├── get-snapshot.js          # snapshot accessor with fallback
│   │   ├── github-fallback.js       # committed snapshot (auto-generated)
│   │   ├── github-snapshot.json     # live snapshot (gitignored, build output)
│   │   ├── profile.js               # name, bio, links, education
│   │   └── skills.js                # skill groups
│   ├── App.jsx
│   ├── index.css                    # Tailwind 4 theme tokens, global styles
│   └── main.jsx
├── index.html                       # entry point with OG meta, skip link
└── vercel.json
```
