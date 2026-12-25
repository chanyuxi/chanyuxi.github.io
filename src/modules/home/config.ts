import cover1 from './assets/1.webp'
import cover2 from './assets/2.webp'
import cover3 from './assets/3.webp'
import cover4 from './assets/4.webp'
import cover5 from './assets/5.webp'
import cover6 from './assets/6.webp'

export interface LyricLine {
  text: string
  time: number
}

export interface Song {
  cover: string
  id: string
  lyrics: LyricLine[]
  snippet: string
  title: string
}

export const DEFAULT_LYRIC_INDEX = 6

export const songs: Song[] = [
  {
    cover: cover1,
    id: 'passing-dragonfly',
    lyrics: [
      { text: '若你没法为我安定', time: 0 },
      { text: '宁愿同渡流浪旅程', time: 4 },
      { text: '不怕面对这无常生命', time: 8 },
      { text: '若你没有愉快心情', time: 12 },
      { text: '来吧描述谁欠你情', time: 16 },
      { text: '黑了倦眼都侧耳倾听', time: 20 },
      { text: '让我做只路过蜻蜓', time: 24 },
      { text: '留下能被怀念过程', time: 28 },
      { text: '虚耗着我这便宜生命', time: 32 },
      { text: '让你被爱是我光荣', time: 36 },
      { text: '无论谁在嫌我煽情', time: 40 },
      { text: '不笑纳也不必扫兴', time: 44 },
    ],
    snippet: '留下能被怀念过程',
    title: '路过蜻蜓',
  },
  {
    cover: cover2,
    id: 'willing-heart',
    lyrics: [
      { text: '从眼角看不到', time: 0 },
      { text: '仿佛已是最直接的裸露', time: 4 },
      { text: '是无力 但有心 暗来 明往', time: 8 },
      { text: '谁说 这算是情愫', time: 12 },
      { text: '但愿我可以没成长', time: 16 },
      { text: '完全凭直觉觅对象', time: 20 },
      { text: '模糊地迷恋你一场', time: 24 },
      { text: '就当风雨下潮涨', time: 28 },
      { text: '如果真的太好 如错看了都好', time: 32 },
      { text: '不想证实有没有过倾慕', time: 36 },
      { text: '是无力 或有心 像谜 像戏', time: 40 },
      { text: '谁又会 似我演得更好', time: 44 },
    ],
    snippet: '但愿我可以没成长',
    title: '有心人',
  },
  {
    cover: cover3,
    id: 'the-moon-represents-my-heart',
    lyrics: [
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
    ],
    snippet: '你问我爱你有多深',
    title: '月亮代表我的心',
  },
  {
    cover: cover4,
    id: 'this-life',
    lyrics: [
      { text: '段段情路也失望', time: 0 },
      { text: '我不甘心说别离', time: 4 },
      { text: '仍旧渴望爱的传奇', time: 8 },
      { text: '不舍不弃', time: 12 },
      { text: '无惧长夜空虚风中继续追', time: 16 },
      { text: '风里笑着风里唱', time: 20 },
      { text: '感激天意碰着你', time: 24 },
      { text: '纵是苦涩都变得美', time: 28 },
      { text: '天也老任海也老', time: 32 },
      { text: '唯望此爱爱未老', time: 36 },
      { text: '愿意今生约定他生再拥抱', time: 40 },
      { text: '是你的双手', time: 44 },
    ],
    snippet: '感激天意碰着你',
    title: '今生今世',
  },
  {
    cover: cover5,
    id: 'missing-you',
    lyrics: [
      { text: '但沙吹进眼 令我极甚为难', time: 0 },
      { text: '无助无望无奈曾立心想放弃', time: 4 },
      { text: '自制自我在每日怨天怨地', time: 8 },
      { text: '情话情意情路情尽都经过也是因你', time: 12 },
      { text: '留下我在昨日过活但如死', time: 16 },
      { text: '痴心像马戏 似小丑眼内希冀', time: 20 },
      { text: '为想得到你 愿竭力以心献技', time: 24 },
      { text: '想你但怨你 暗街灯也在想你', time: 28 },
      { text: '但却在暗示结局甚迷离', time: 32 },
      { text: '无助无望无奈曾立心想放弃', time: 36 },
      { text: '自制自我在每日怨天怨地', time: 40 },
      { text: '情话情意情路情尽都经过也是因你', time: 44 },
    ],
    snippet: '暗街灯也在想你',
    title: '想你',
  },
  {
    cover: cover6,
    id: 'left-and-right-hand',
    lyrics: [
      { text: '从那天起我竟调乱左右', time: 0 },
      { text: '习惯都扭转了呼吸都张不开口', time: 4 },
      { text: '你离开了 却散落四周', time: 8 },
      { text: '从那天起我恋上我左手', time: 12 },
      { text: '从那天起我讨厌我右手', time: 16 },
      { text: '为何没力气去捉紧这一点火花', time: 20 },
      { text: '天高海深 有什么可拥有', time: 24 },
      { text: '留住你 别要走', time: 28 },
      { text: '无奈怎能够', time: 32 },
      { text: '除下在左右我的手扣', time: 36 },
      { text: '有爱难偷', time: 40 },
      { text: '从那天起我不辨别前后', time: 44 },
    ],
    snippet: '为何没力气去捉紧这一点火花',
    title: '左右手',
  },
]
