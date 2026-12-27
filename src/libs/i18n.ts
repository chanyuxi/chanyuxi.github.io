import { MAX_CHAT_MESSAGE_LENGTH } from '@chanyuxi/blog-contracts/chat'
import { MAX_PROFILE_BIO_LENGTH } from '@chanyuxi/blog-contracts/profiles'
import { MAX_SITE_LIKES_INCREMENT } from '@chanyuxi/blog-contracts/site'
import { createInstance, type i18n as I18n } from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

import { MAX_POSTS_PER_USER } from '@/constants/posts'
import en from '@/locales/en.json'
import zh from '@/locales/zh.json'
import { MIN_PASSWORD_LENGTH } from '@/modules/auth/config'

// Chinese has only the "other" plural category.
type ChineseMessages = {
  [Group in keyof typeof en.translation]: Omit<typeof en.translation[Group], `${string}_one`>
}

const resources = {
  en,
  zh: zh satisfies { errors: typeof en.errors, translation: ChineseMessages },
}

export const supportedLanguages = Object.keys(resources)

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: typeof resources.en
  }
}

const options = {
  fallbackLng: 'en',
  initAsync: false,
  interpolation: {
    defaultVariables: {
      MAX_CHAT_MESSAGE_LENGTH,
      MAX_POSTS_PER_USER,
      MAX_PROFILE_BIO_LENGTH,
      MAX_SITE_LIKES_INCREMENT,
      MIN_PASSWORD_LENGTH,
    },
    escapeValue: false,
  },
  resources,
  supportedLngs: supportedLanguages,
}

const detector = new LanguageDetector()
export const i18n: I18n = createInstance().use(detector).use(initReactI18next)
void i18n.init({
  ...options,
  detection: {
    caches: [],
    convertDetectedLanguage: code => code.split('-')[0].toLowerCase(),
    lookupLocalStorage: 'language',
    order: ['localStorage', 'navigator'],
  },
})

// Only an explicit switch should pin the language across visits.
i18n.on('languageChanged', language => detector.cacheUserLanguage(language, ['localStorage']))

// Poetry shares the resources, but never reads or overwrites the visitor's preference.
export const poetryI18n: I18n = createInstance()
void poetryI18n.init({ ...options, lng: 'zh' })
