/**
 * Skills grouped by discipline. `weight: 'core'` marks the .NET track,
 * which gets the dominant panel in the Skills layout.
 */

export const skillGroups = [
  {
    id: 'backend',
    label: 'Backend & Fullstack',
    weight: 'core',
    blurb: 'The career track. Strong C# foundation, going deep on ASP.NET Core, backend architecture, and database systems.',
    skills: [
      { name: 'C#', context: 'since day one' },
      { name: 'ASP.NET Core', context: 'Bastion · EoB' },
      { name: 'EF Core', context: 'ORM · migrations' },
      { name: 'SQL Server', context: 'Bastion' },
      { name: 'REST APIs', context: 'minimal + DTOs' },
      { name: 'System Design', context: 'multiplayer BaaS' },
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    weight: 'normal',
    skills: [
      { name: 'C#', context: 'backends · Unity' },
      { name: 'Java', context: 'OOP · desktop' },
      { name: 'Kotlin', context: 'Android' },
      { name: 'TypeScript', context: 'ProjectEchoes' },
      { name: 'Dart', context: 'Flutter apps' },
      { name: 'C++', context: 'foundations' },
    ],
  },
  {
    id: 'web',
    label: 'Web',
    weight: 'normal',
    skills: [
      { name: 'React', context: 'this portfolio' },
      { name: 'Tailwind CSS', context: 'UI systems' },
      { name: 'Firebase', context: 'realtime DB' },
      { name: 'Supabase', context: 'Postgres · BaaS' },
      { name: 'Vite', context: 'build tooling' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    weight: 'normal',
    skills: [
      { name: 'Flutter', context: 'SweetSlice · Mockify' },
      { name: 'Jetpack Compose', context: 'Akalatopia' },
      { name: 'Android (Kotlin)', context: 'native UI' },
    ],
  },
  {
    id: 'game',
    label: 'Game & Hardware',
    weight: 'normal',
    skills: [
      { name: 'Unity', context: 'EoB · Tindahan' },
      { name: 'Gameplay Systems', context: 'C# logic · HUD' },
      { name: 'Arduino', context: 'hardware tinkering' },
    ],
  },
]

export default skillGroups
