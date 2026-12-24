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
          <p className="section-body mt-6 max-w-2xl text-lg">
            {t('intro.bio')}
          </p>
          <p className="section-body mt-3 max-w-2xl text-lg">
            {t('intro.focus')}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link className={buttonVariants({ size: 'lg' })} to="/product">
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
            className="aspect-4/3 w-full rounded-2xl object-cover object-top"
            decoding="async"
            height={518}
            src={avatar}
            width={518}
          />
          <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-muted-soft">{t('intro.education')}</p>
              <p className="mt-1 text-ink dark:text-stone-200">
                {t('intro.degree')}
              </p>
            </div>
            <div>
              <p className="text-muted-soft">{t('intro.university')}</p>
              <p className="mt-1 text-ink dark:text-stone-200">
                {t('intro.school')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
