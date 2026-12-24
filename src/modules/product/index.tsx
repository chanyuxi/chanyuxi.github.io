import { useTranslation } from 'react-i18next'

import { featuredProjects } from './projects'

export default function ProductIndex() {
  const { t } = useTranslation()

  return (
    <div>
      <section className="section-spacing">
        <div className="base-container">
          <h1 className="font-serif text-4xl leading-tight font-normal tracking-section text-ink sm:text-6xl dark:text-stone-50">
            {t('product.indexHeading')}
          </h1>
        </div>
      </section>

      <section aria-labelledby="professional-work-heading" className="bg-canvas-soft section-spacing dark:bg-dark-elevated">
        <div className="base-container">
          <h2 className="font-serif text-3xl leading-tight font-normal tracking-section text-ink sm:text-4xl dark:text-stone-50" id="professional-work-heading">
            {t('product.professionalWork')}
          </h2>

          <div className="mt-8">
            {featuredProjects.map(project => (
              <article className="border-t border-hairline py-7 sm:py-8" key={project.slug}>
                <h3 className="font-serif text-2xl leading-tight font-normal tracking-section text-ink sm:text-3xl dark:text-stone-50">
                  {t(project.name)}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(project.type)}</p>
                <p className="section-body mt-3 max-w-2xl">{t(project.summary)}</p>
                {'question' in project && (
                  <p className="mt-3 max-w-2xl leading-6 text-muted-foreground">{t(project.question)}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
