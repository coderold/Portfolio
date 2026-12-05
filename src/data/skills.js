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
      { name: 'C#', level: 'proficient' },
      { name: 'ASP.NET Core', level: 'going deep' },
      { name: 'EF Core', level: 'working' },
      { name: 'SQL Server', level: 'working' },
      { name: 'REST APIs', level: 'working' },
      { name: 'System Design', level: 'growing' },
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    weight: 'normal',
    skills: [
      { name: 'C#', level: 'proficient' },
      { name: 'Java', level: 'proficient' },
      { name: 'Kotlin', level: 'proficient' },
      { name: 'TypeScript', level: 'working' },
      { name: 'Dart', level: 'working' },
      { name: 'C++', level: 'familiar' },
    ],
  },
  {
    id: 'web',
    label: 'Web',
    weight: 'normal',
    skills: [
      { name: 'React', level: 'intermediate' },
      { name: 'Tailwind CSS', level: 'intermediate' },
      { name: 'Firebase', level: 'intermediate' },
      { name: 'Supabase', level: 'intermediate' },
      { name: 'Vite', level: 'working' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    weight: 'normal',
    skills: [
      { name: 'Flutter', level: 'comfortable' },
      { name: 'Jetpack Compose', level: 'comfortable' },
      { name: 'Android (Kotlin)', level: 'comfortable' },
    ],
  },
  {
    id: 'game',
    label: 'Game & Hardware',
    weight: 'normal',
    skills: [
      { name: 'Unity', level: 'shipped' },
      { name: 'Gameplay Systems', level: 'shipped' },
      { name: 'Arduino', level: 'comfortable' },
    ],
  },
]

export default skillGroups
