/**
 * Curated featured projects. This is hand-maintained content —
 * update descriptions/links here when projects change.
 * `id` should match the GitHub repo name where applicable.
 */

export const flagshipProject = {
  id: 'echoes-of-bathala',
  title: 'Echoes of Bathala',
  role: 'Co-founder · Gameplay & Systems · Frontend',
  tagline: 'Filipino-mythology MMORPG meets a bare-metal C# multiplayer BaaS.',
  description:
    'An ambitious MMORPG crypto game built with Unity (C#), deeply inspired by Filipino mythology — specifically the legend of the Bakunawa. What began as our thesis is now a two-part startup: the flagship game as a live proof of concept, and a multiplayer Backend-as-a-Service built for game studios that need large player and entity counts at a stable 60Hz tick — without the cost and complexity of typical cloud multiplayer infrastructure.',
  highlights: [
    'Gameplay systems and core C# logic',
    'Frontend development — GUI, HUD, UI flow',
    'Asset creation and integration',
    'Backend-related game mechanics and systems',
  ],
  tech: ['C#', 'Unity', 'ASP.NET Core', 'TypeScript', 'Blockchain', 'Multiplayer Netcode'],
  links: {
    site: 'https://www.projectechoes.studio',
    repo: 'https://github.com/coderold/ProjectEchoes',
  },
  accent: 'amber',
}

export const featuredProjects = [
  {
    id: 'Bastion',
    title: 'Bastion',
    tagline: 'Self-hostable game backend in a box.',
    description:
      'An instant self-hostable auth, leaderboard, and cloud-save backend for Unity games, built on ASP.NET Core. The productized sibling of the Echoes of Bathala backend — drop it in and your game has accounts, scores, and persistence.',
    tech: ['C#', 'ASP.NET Core', 'Unity', 'EF Core', 'SQL Server'],
    links: { repo: 'https://github.com/coderold/Bastion' },
    accent: 'emerald',
  },
  {
    id: 'GameStore',
    title: 'GameStore',
    tagline: '.NET 10 minimal API, studied end to end.',
    description:
      'A .NET 10 minimal API practice project covering EF Core with SQLite, route groups, DTOs, and input validation. Deliberate, reference-grade backend work — the kind of repo a hiring manager can actually read.',
    tech: ['.NET 10', 'C#', 'EF Core', 'SQLite', 'Minimal APIs'],
    links: { repo: 'https://github.com/coderold/GameStore' },
    accent: 'sky',
  },
  {
    id: 'Tindahan',
    title: 'Tindahan',
    tagline: 'Low-poly horror on a familiar street.',
    description:
      'A short-form, low-poly psychological horror game set in a familiar, atmospheric late-night Philippine residential neighborhood. Built in Unity with C#.',
    tech: ['C#', 'Unity', 'Game Design'],
    links: { repo: 'https://github.com/coderold/Tindahan' },
    accent: 'rose',
  },
  {
    id: 'Akalatopia',
    title: 'Akalatopia',
    tagline: 'Filipino children\u2019s books, discoverable.',
    description:
      'A Filipino children\u2019s book discovery app — my first full-stack mobile project, built in late 2023 with Kotlin, Jetpack Compose, Supabase, and Firebase Realtime Database.',
    tech: ['Kotlin', 'Jetpack Compose', 'Supabase', 'Firebase'],
    links: { repo: 'https://github.com/coderold/Akalatopia' },
    accent: 'violet',
  },
  {
    id: 'SweetSlice',
    title: 'SweetSlice',
    tagline: 'Cake ordering, made to measure.',
    description:
      'A Flutter-based cake ordering application that lets users customize flavors, sizes, add-ons, and delivery options through an intuitive UI.',
    tech: ['Flutter', 'Dart', 'UI/UX'],
    links: {
      repo: 'https://github.com/coderold/SweetSlice',
      live: 'https://sweet-slice.vercel.app',
    },
    accent: 'orange',
  },
]

export const allProjects = [flagshipProject, ...featuredProjects]

export default { flagshipProject, featuredProjects, allProjects }
