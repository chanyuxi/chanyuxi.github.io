import type { TFunction } from 'i18next'

import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import LanguagePicker from '@/components/common/language-picker'
import { Badge } from '@/components/ui/badge'
import { APP_VERSION } from '@/constants/app'
import { EXTERNAL_LINKS } from '@/constants/external-links'

import { QrCodeDialog } from './components/qr-code-dialog'

interface FooterGroup {
  items: FooterItem[]
  title: string
}

type FooterItem
  = | { label: string, link: string }
    | { label: string, qrcode: keyof typeof EXTERNAL_LINKS.qrCodes }

export default function Footer() {
  const { t } = useTranslation()
  const footerGroups = getFooterGroups(t)
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-canvas-soft transition-colors duration-300 dark:bg-dark-elevated">
      <div className="base-container pt-16 sm:pt-20 lg:pt-28">
        <div className="grid gap-y-10 sm:grid-cols-[1fr_auto] sm:gap-x-8">
          <p className="font-serif text-4xl leading-none tracking-display text-ink sm:text-5xl dark:text-stone-100">
            CHANYUXI
          </p>

          <div className="grid sm:row-span-2 sm:self-center lg:grid-cols-[auto_auto] lg:gap-x-12 lg:gap-y-6 xl:gap-x-24 dark:text-stone-300">
            {footerGroups.map(group => (
              <ul aria-label={group.title} className="flex flex-wrap gap-x-2" key={group.title}>
                {group.items.map(item => (
                  <li className="flex" key={item.label}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <div className="self-end text-xs text-muted-foreground tabular-nums dark:text-muted-foreground/80" lang="en">
            <p className="text-balance sm:text-sm">
              {`© ${currentYear} CHANYUXI · All rights reserved`}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-6">
              <span>{`Version ${APP_VERSION}`}</span>
              <LanguagePicker placement="footer" />
            </div>
          </div>
        </div>

        <img
          alt=""
          className="mt-10 aspect-5/2 w-full mask-t-from-30% mask-t-to-100% object-cover object-[50%_75%] opacity-80 brightness-110 saturate-60 sm:mt-16 sm:aspect-3/1 lg:mt-28 dark:brightness-75"
          decoding="async"
          height={1080}
          loading="lazy"
          src="/images/platform/footer_backgroud.webp"
          width={1920}
        />
      </div>
    </footer>
  )
}

function FooterLink({ item }: { item: FooterItem }) {
  const badge = <Badge variant="footer">{item.label}</Badge>

  if ('qrcode' in item) {
    return (
      <QrCodeDialog
        label={badge}
        value={EXTERNAL_LINKS.qrCodes[item.qrcode]}
      />
    )
  }

  if (/^https?:\/\//.test(item.link)) {
    return (
      <a
        className="quiet-link"
        href={item.link}
        rel="noreferrer"
        target="_blank"
      >
        {badge}
      </a>
    )
  }

  return <Link className="quiet-link" to={item.link}>{badge}</Link>
}

function getFooterGroups(t: TFunction): FooterGroup[] {
  return [
    {
      items: [
        { label: t('footer.about'), link: '/introduction' },
        { label: t('posts.title'), link: '/post' },
        { label: t('footer.poetry'), link: '/poetries/entrance' },
      ],
      title: t('footer.explore'),
    },
    {
      items: [
        { label: 'ESLint Waltz', link: EXTERNAL_LINKS.projects.eslintWaltz },
        { label: 'Postsop', link: EXTERNAL_LINKS.projects.postsop },
        { label: 'Form', link: EXTERNAL_LINKS.projects.form },
      ],
      title: t('footer.projects'),
    },
    {
      items: [
        { label: 'GitHub', link: EXTERNAL_LINKS.social.github },
        { label: t('footer.project'), link: EXTERNAL_LINKS.projects['chanyuxi.github.io'] },
        { label: t('footer.changelog'), link: '/changelog' },
      ],
      title: t('footer.code'),
    },
    {
      items: [
        { label: 'WhatsApp', qrcode: 'whatsapp' },
        { label: 'Telegram', link: EXTERNAL_LINKS.social.telegram },
        { label: t('footer.wechat'), qrcode: 'wechat' },
        { label: 'QQ', qrcode: 'qq' },
      ],
      title: t('footer.contact'),
    },
  ]
}
