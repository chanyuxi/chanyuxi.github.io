import { useEffect, useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useMatches } from 'react-router'

import en from '@/locales/en.json'

export interface PageMetadata {
  /** Hides the site footer for this route and every nested child route. */
  hideFooter?: boolean
  page: keyof typeof en.translation.titles
}

export function RouteMetadata() {
  const { i18n, t } = useTranslation()
  const language = i18n.resolvedLanguage ?? i18n.language

  useLayoutEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language
  }, [language])

  const matches = useMatches()
  let metadata: PageMetadata | undefined

  for (let index = matches.length - 1; index >= 0; index -= 1) {
    const handle = matches[index].handle

    if (isPageMetadata(handle)) {
      metadata = handle
      break
    }
  }

  useEffect(() => {
    if (!metadata) return

    document.title = t(`titles.${metadata.page}`)
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute('content', t(`descriptions.${metadata.page}`))
  }, [metadata, t])

  return null
}

/** True when the active route chain declares `hideFooter` on any route handle. */
export function useIsFooterHidden() {
  return useMatches().some((match) => {
    const handle = match.handle

    return isPageMetadata(handle) && handle.hideFooter === true
  })
}

function isPageMetadata(value: unknown): value is PageMetadata {
  if (!value || typeof value !== 'object') return false

  const candidate = value as Partial<PageMetadata>

  return typeof candidate.page === 'string' && Object.hasOwn(en.translation.titles, candidate.page)
}
