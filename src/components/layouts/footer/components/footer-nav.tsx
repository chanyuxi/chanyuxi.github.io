import type { TFunction } from 'i18next'

import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { EXTERNAL_LINKS } from '@/constants/external-links'

import { QrCodeDialog } from './qr-code-dialog'

interface FooterGroup {
  items: FooterItem[]
  title: string
}

type FooterItem
  = | { label: string, link: string }
    | { label: string, qrcode: keyof typeof EXTERNAL_LINKS.qrCodes }

export function FooterNav() {
  const { t } = useTranslation()
  const footerGroups = getFooterGroups(t)

  return (
    <nav className="flex flex-col gap-9 text-left text-body dark:text-stone-300">
      {footerGroups.map(group => (
        <div key={group.title}>
          <h2 className="font-medium text-ink dark:text-stone-100">
            {group.title}
          </h2>
          <ul
            aria-label={group.title}
            className="mt-1.5 flex flex-col items-start"
          >
            {group.items.map(item => (
              <li
                className="flex"
                key={item.label}
              >
                <FooterLink item={item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function FooterLink({ item }: { item: FooterItem }) {
  const label = <span>{item.label}</span>

  if ('qrcode' in item) {
    return (
      <QrCodeDialog
        label={label}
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
        {label}
      </a>
    )
  }

  return (
    <Link
      className="quiet-link"
      to={item.link}
    >
      {label}
    </Link>
  )
}

// TODO: 迁移到 src\components\layouts\footer\config.ts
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
        {
          label: t('footer.project'),
          link: EXTERNAL_LINKS.projects['chanyuxi.github.io'],
        },
        { label: t('footer.changelog'), link: '/changelog' },
      ],
      title: t('footer.code'),
    },
    {
      items: [
        // Currently unavailable for public access (pending registration/filing).
        // { label: 'WhatsApp', qrcode: 'whatsapp' },
        // { label: 'Telegram', link: EXTERNAL_LINKS.social.telegram },
        { label: t('footer.wechat'), qrcode: 'wechat' },
        { label: 'QQ', qrcode: 'qq' },
      ],
      title: t('footer.contact'),
    },
  ]
}
