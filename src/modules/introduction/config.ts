export const skillGroups = [
  {
    items: [
      { name: 'React', years: 4 },
      { name: 'Next.js' },
      { name: 'Vue', years: 4 },
      { name: 'React Native', years: 1 },
      { name: 'Expo' },
      { name: 'NestJS' },
      { name: 'Express' },
      { name: 'UniApp' },
      { name: 'Electron' },
    ],
    title: 'skills.frameworks',
  },
  {
    items: [
      { name: 'Vite' },
      { name: 'Webpack' },
      { name: 'Rollup' },
      { name: 'ESLint' },
      { name: 'Prettier' },
      { name: 'Vitest' },
      { name: 'Jest' },
      { name: 'Changesets' },
      { name: 'Vercel' },
    ],
    title: 'skills.engineering',
  },
  {
    items: [
      { name: 'Tailwind CSS' },
      { name: 'Bootstrap' },
      { name: 'shadcn/ui' },
      { name: 'Radix UI' },
      { name: 'Sass' },
      { name: 'PostCSS' },
      { name: 'Framer Motion' },
    ],
    title: 'skills.styling',
  },
  {
    items: [
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Java' },
      { name: 'Node.js' },
      { name: 'SQL' },
      { name: 'PostgreSQL' },
    ],
    title: 'skills.languages',
  },
  {
    items: [
      { name: 'Zustand' },
      { name: 'Redux Toolkit' },
      { name: 'TanStack Query' },
      { name: 'TanStack Table' },
      { name: 'React Hook Form' },
      { name: 'Zod' },
      { name: 'Prisma' },
      { name: 'Drizzle' },
      { name: 'Redis' },
      { name: 'i18next' },
      { name: 'ECharts' },
    ],
    title: 'skills.tools',
  },
] as const

export const career = [
  {
    companyKey: 'career.currentCompany',
    contributions: [
      'career.fiat',
      'career.p2mi',
      'career.paylabs',
    ],
    period: null,
    status: 'current',
    summaryKey: 'career.currentRole',
  },
  {
    companyKey: 'career.resumeCompany',
    contributions: [
      'career.resume',
      'career.docs',
      'career.plugin',
      'career.crossPlatform',
    ],
    period: '2023.03 - 2025.11',
    status: null,
    summaryKey: 'career.resumeRole',
  },
  {
    companyKey: 'career.bankCompany',
    contributions: [
      'career.pages',
      'career.shared',
      'career.documents',
    ],
    period: '2022.10 - 2023.02',
    status: 'internship',
    summaryKey: 'career.bankRole',
  },
] as const
