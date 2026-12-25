import { EXTERNAL_LINKS } from '@/constants/external-links'

export type MonologueAction
  = | { href: string, kind: 'external' | 'internal', label: string }
    | { kind: 'unavailable', label: string }

export const monologueActions = [
  { href: EXTERNAL_LINKS.social.github, kind: 'external', label: 'GITHUB' },
  { href: '/cooperation', kind: 'internal', label: 'COOPERATION' },
  { kind: 'unavailable', label: 'RSS' },
] as const satisfies readonly MonologueAction[]

export const monologueQuotes = {
  biography: {
    lines: [
      '我不喜欢别人叫我 Leslie 或张国荣，我喜欢大家叫我哥哥',
      '因为很有亲人的感覺',
    ],
    source: '摘自《不羁的风：张国荣传》',
  },
  film: {
    lines: [
      '我曾经听人说过，当你不能够再拥有',
      '你唯一可以做的，就是令自己不要忘记',
    ],
    source: '电影《东邪西毒》',
  },
}
