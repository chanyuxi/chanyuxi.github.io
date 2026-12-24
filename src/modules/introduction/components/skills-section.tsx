import { useTranslation } from 'react-i18next'

const skillGroups = [
  {
    items: [
      { name: 'React / TypeScript', years: 4 },
      { name: 'Vue', years: 4 },
      { name: 'JavaScript / jQuery' },
    ],
    title: 'skills.web',
  },
  {
    items: [
      { name: 'React Native / Expo', years: 1 },
      { name: 'Kotlin' },
      { name: 'UniApp / Electron' },
    ],
    title: 'skills.crossPlatform',
  },
  {
    items: [
      { name: 'TanStack Table' },
      { name: 'TanStack Query' },
      { nameKey: 'skills.validation' },
    ],
    title: 'skills.data',
  },
] as const

export function SkillsSection() {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="skills-heading" className="bg-surface section-spacing dark:bg-dark-surface">
      <div className="base-container grid gap-8">
        <h2 className="font-serif text-3xl font-normal tracking-section sm:text-4xl" id="skills-heading">
          {t('skills.title')}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {skillGroups.map(group => (
            <div className="border-t border-hairline pt-4" key={group.title}>
              <h3 className="text-sm font-medium text-muted-foreground">{t(group.title)}</h3>
              <ul className="mt-4 grid gap-2 text-base text-ink dark:text-stone-100">
                {group.items.map(skill => (
                  <li className="flex flex-wrap items-baseline gap-x-2" key={'name' in skill ? skill.name : skill.nameKey}>
                    {'name' in skill ? skill.name : t(skill.nameKey)}
                    {'years' in skill && (
                      <span className="text-sm text-muted-foreground tabular-nums">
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
