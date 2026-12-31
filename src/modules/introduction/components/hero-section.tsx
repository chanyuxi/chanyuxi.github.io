import ArrowUpRight from '~icons/lucide/arrow-up-right'
import Mail from '~icons/lucide/mail'
import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'

import avatar from '../assets/avatar.webp'

export function HeroSection() {
  const { t } = useTranslation()
  const shouldReduceMotion = useReducedMotion()
  const initial = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
  const visible = { opacity: 1, y: 0 }

  return (
    <motion.section
      animate={visible}
      className="section-spacing"
      initial={initial}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
    >
      <div className="base-container grid gap-10 lg:grid-cols-hero lg:items-center lg:gap-16">
        <div>
          <h1 className="font-serif text-3xl font-normal tracking-section sm:text-6xl">
            {t('intro.name')}
          </h1>
          {t('intro.bio').split('\n\n').map((paragraph, index) => (
            <p
              className={index === 0
                ? 'section-body mt-6 max-w-2xl text-lg'
                : 'section-body mt-4 max-w-2xl text-lg'}
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}

          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <div className="flex items-baseline gap-2">
              <dt className="text-muted-soft">{t('intro.education')}</dt>
              <dd className="text-ink dark:text-stone-200">{t('intro.degree')}</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-muted-soft">{t('intro.university')}</dt>
              <dd className="text-ink dark:text-stone-200">{t('intro.school')}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className={buttonVariants({ size: 'lg' })}
              to="/product"
            >
              {t('product.browseWork')}
              <ArrowUpRight data-icon="inline-end" />
            </Link>
            <a
              className={buttonVariants({ size: 'lg', variant: 'outline' })}
              href="mailto:2438149743@qq.com"
            >
              <Mail data-icon="inline-start" />
              {t('intro.email')}
            </a>
          </div>
        </div>

        <div>
          <img
            alt={t('intro.portrait')}
            className="aspect-square w-full rounded-full object-cover"
            decoding="async"
            height={518}
            src={avatar}
            width={518}
          />
        </div>
      </div>
    </motion.section>
  )
}
