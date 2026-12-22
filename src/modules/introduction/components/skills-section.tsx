import type { TFunction } from 'i18next'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Progress } from '@/components/ui/progress'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { useMinBreakpoint } from '@/hooks/use-breakpoint'

interface Skill {
  details: (SkillDetail | string)[]
  items: string
  label: string
}

interface SkillDetail {
  completedProjects: string
  highlights: string[]
  name: string
  proficiency: number
  usageTime: number
}

export function SkillsSection() {
  const { t } = useTranslation()
  const isTwoColumn = useMinBreakpoint('md')

  const [actives, setActives] = useState<number[]>([])

  const handleOpenChange = (index: number) => {
    const indexGroup = isTwoColumn
      ? index % 2 === 0 ? [index, index + 1] : [index - 1, index]
      : [index]

    setActives(actives.includes(index) ? [] : indexGroup)
  }

  return (
    <section className="bg-canvas-soft section-spacing dark:bg-dark-elevated">
      <div className="base-container">
        <div className="grid gap-8">
          <div>
            <p className="section-eyebrow">
              {t('skills.title')}
            </p>
            <h2 className="section-heading">
              {t('skills.heading')}
            </h2>
          </div>

          <div className="grid gap-x-10 md:grid-cols-2">
            {getSkills(t).map((group, index) => (
              <Collapsible
                className="py-5"
                key={group.items}
                onOpenChange={() => handleOpenChange(index)}
                open={actives.includes(index)}
              >
                <CollapsibleTrigger>
                  <h3 className="font-medium text-skill-label">
                    {group.label}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-skill-summary">
                    {group.items}
                  </p>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="mt-4 flex flex-wrap gap-2 py-1">
                    {group.details.map((skill) => {
                      const name
                        = typeof skill === 'string' ? skill : skill.name

                      return <SkillBadge key={name} skillDetail={skill} />
                    })}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function getSkills(t: TFunction): Skill[] {
  return [
    {
      details: [
        'JavaScript',
        'TypeScript',
        'Node.js',
        'CSS',
        'Sass',
        'Java',
        'Kotlin',
        'Rust',
        'C',
      ],
      items: 'JavaScript · TypeScript · Node.js',
      label: t('skills.languages'),
    },
    {
      details: [
        {
          completedProjects: '30+',
          highlights: [t('skills.source')],
          name: 'Vue',
          proficiency: 80,
          usageTime: 4,
        },
        {
          completedProjects: '30+',
          highlights: [
            t('skills.source'),
            t('skills.hooks'),
          ],
          name: 'React',
          proficiency: 90,
          usageTime: 4,
        },
        {
          completedProjects: '5+',
          highlights: [t('skills.expo')],
          name: 'React Native',
          proficiency: 70,
          usageTime: 1,
        },
        'Uniapp',
        'Electron',
      ],
      items: 'Vue · React · React Native · Uniapp',
      label: t('skills.frameworks'),
    },
    {
      details: ['Vuex', 'Pinia', 'Redux', 'Axios', 'Zod', 'Zustand'],
      items: 'Vuex · Pinia · Redux · Axios',
      label: t('skills.data'),
    },
    {
      details: ['Vite', 'Webpack', 'Rollup', 'Esbuild', 'ESLint'],
      items: 'Vite · Webpack · Rollup · Esbuild · ESLint',
      label: t('skills.tooling'),
    },
    {
      details: [
        'Tailwind CSS',
        'Ant Design',
        'Element UI',
        'GitFlow',
        t('skills.responsive'),
      ],
      items: 'Tailwind CSS · Ant Design · Element UI · GitFlow',
      label: t('skills.delivery'),
    },
  ]
}

function SkillBadge({
  skillDetail,
}: {
  skillDetail: Skill['details'][number]
}) {
  const { t } = useTranslation()
  const name = typeof skillDetail === 'string' ? skillDetail : skillDetail.name
  const badge = (
    <Badge variant="skill">
      {name}
    </Badge>
  )

  if (typeof skillDetail === 'string') return badge

  return (
    <Tooltip>
      <TooltipTrigger className="rounded-full">
        {badge}
      </TooltipTrigger>
      <TooltipContent
        hiddenArrow
        sideOffset={8}
        variant="rich"
      >
        <p className="text-sm font-medium">{name}</p>

        <dl className="grid grid-cols-2 gap-3 border-y border-foreground/15 py-3">
          <div>
            <dt>{t('skills.experience')}</dt>
            <dd className="mt-1 italic">{t('skills.years', { count: skillDetail.usageTime })}</dd>
          </div>
          <div>
            <dt>{t('skills.projects')}</dt>
            <dd className="mt-1 italic">{skillDetail.completedProjects}</dd>
          </div>
        </dl>

        <Progress
          aria-label={t('skills.level', { name })}
          className="gap-x-3 gap-y-2 **:data-[slot=progress-indicator]:bg-foreground **:data-[slot=progress-track]:bg-foreground/20"
          value={skillDetail.proficiency}
        >
          <span>{t('skills.proficiency')}</span>
          <span className="ml-auto italic">
            {`${skillDetail.proficiency}%`}
          </span>
        </Progress>

        <div>
          <p>{t('skills.highlights')}</p>
          <ul className="mt-2 space-y-1.5">
            {skillDetail.highlights.map(highlight => (
              <li className="flex gap-2 leading-5 italic" key={highlight}>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </TooltipContent>
    </Tooltip>
  )
}
