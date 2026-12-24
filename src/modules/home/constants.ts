/**
 * TODO:
 *
 * 每个子模块下如 modules/home、modules/poetries 等
 * 应该增加 config.ts，将如 constants 之类的文件放入管理，并移除本文件
 */

import albumCover from './assets/album-cover.webp'

export const COVER_SRC = albumCover

export const lyrics = [
  { text: '我的情不移', time: 0 },
  { text: '我的爱不变', time: 4 },
  { text: '月亮代表我的心', time: 8 },
  { text: '轻轻的一个吻', time: 12 },
  { text: '已经打动我的心', time: 16 },
  { text: '深深的一段情', time: 20 },
  { text: '教我思念到如今', time: 24 },
  { text: '你问我爱你有多深', time: 28 },
  { text: '我爱你有几分', time: 32 },
  { text: '你去想一想', time: 36 },
  { text: '你去看一看', time: 40 },
  { text: '月亮代表我的心', time: 44 },
]

export const currentIndex = 6
