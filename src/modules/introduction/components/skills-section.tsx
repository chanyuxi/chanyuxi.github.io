import { useTranslation } from 'react-i18next'

// TODO: 收到 src\modules\introduction\config.ts 统一管理
const skillGroups = [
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

const orderedSkillGroups = skillGroups.toSorted((a, b) => b.items.length - a.items.length)

export function SkillsSection() {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="skills-heading" className="bg-surface pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-24 dark:bg-dark-surface">
      <div className="base-container grid gap-8">
        <h2 className="font-serif text-3xl font-normal tracking-section sm:text-4xl" id="skills-heading">
          {t('skills.title')}
        </h2>
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {orderedSkillGroups.map(group => (
            <div className="min-w-0" key={group.title}>
              <h3 className="text-lg font-medium text-skill-label sm:text-xl">{t(group.title)}</h3>
              <ul className="mt-2 grid gap-1 text-sm leading-6 text-foreground sm:text-base" role="list">
                {group.items.map(skill => (
                  <li className="flex flex-wrap items-baseline gap-x-1.5" key={skill.name}>
                    <span>{skill.name}</span>
                    {'years' in skill && (
                      <span className="text-sm whitespace-nowrap text-primary/70 tabular-nums">
                        {t('skills.years', { count: skill.years })}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
