/**
 * TODO:
 *
 * 每个子模块下如 modules/home、modules/poetries 等
 * 应该增加 config.ts，将如 constants 之类的文件放入管理，并移除本文件
 */

import coverPassingDragonfly from './assets/1.webp'
import coverWillingHeart from './assets/2.webp'
import coverThisLife from './assets/3.webp'
import coverMissingYou from './assets/4.webp'
import coverLeftHand from './assets/5.webp'
import albumCover from './assets/album-cover.webp'

export interface LyricLine {
  text: string
  time: number
}

export interface Song {
  cover: string
  id: string
  likes: number
  lyrics: LyricLine[]
  snippet: string
  title: string
}

export const DEFAULT_SONG_INDEX = 2
export const DEFAULT_LYRIC_INDEX = 6

export const songs: Song[] = [
  {
    cover: coverPassingDragonfly,
    id: 'passing-dragonfly',
    likes: 9642,
    lyrics: [
      { text: '让我做只路过蜻蜓', time: 0 },
      { text: '留下能被怀念过程', time: 4 },
      { text: '虚耗着我这便宜生命', time: 8 },
      { text: '让你被爱是我光荣', time: 12 },
      { text: '无论谁在嫌我煽情', time: 16 },
      { text: '不笑纳也不必扫兴', time: 20 },
      { text: '哭我为了感动谁', time: 24 },
      { text: '笑又为了碰着谁', time: 28 },
      { text: '看着你的眼 勾引我的泪', time: 32 },
      { text: '为何流入沟渠', time: 36 },
      { text: '不寄望会感动谁', time: 40 },
      { text: '只怕我会比你累', time: 44 },
    ],
    snippet: '留下能被怀念过程',
    title: '路过蜻蜓',
  },
  {
    cover: coverWillingHeart,
    id: 'willing-heart',
    likes: 10318,
    lyrics: [
      { text: '寂寞也挥发着余香', time: 0 },
      { text: '原来情动正是这样', time: 4 },
      { text: '曾忘掉这种遐想', time: 8 },
      { text: '这么超乎我想象', time: 12 },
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
    cover: albumCover,
    id: 'the-moon-represents-my-heart',
    likes: 10693,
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
    cover: coverThisLife,
    id: 'this-life',
    likes: 9317,
    lyrics: [
      { text: '幻变的一生', time: 0 },
      { text: '默默期待一份爱', time: 4 },
      { text: '踏过多少弯', time: 8 },
      { text: '段段情路也失望', time: 12 },
      { text: '我不甘心说别离', time: 16 },
      { text: '仍旧渴望爱的传奇', time: 20 },
      { text: '不舍不弃', time: 24 },
      { text: '无惧长夜空虚风中继续追', time: 28 },
      { text: '风里笑着风里唱', time: 32 },
      { text: '感激天意碰着你', time: 36 },
      { text: '纵是苦涩都变得美', time: 40 },
      { text: '天也老 任海也老', time: 44 },
    ],
    snippet: '感激天意碰着你',
    title: '今生今世',
  },
  {
    cover: coverMissingYou,
    id: 'missing-you',
    likes: 8650,
    lyrics: [
      { text: '呆坐半晚 咖啡早渗着冰冷', time: 0 },
      { text: '是否心已淡 是挂念你的冷淡', time: 4 },
      { text: '难合上眼 枕边早垫着冰冷', time: 8 },
      { text: '夜深不觉冷 但似躺在泥滩', time: 12 },
      { text: '长夜冷冷 晚风想冷漠驱散', time: 16 },
      { text: '但千种慨叹 在脑内快速泛滥', time: 20 },
      { text: '暗街灯也在想你', time: 24 },
      { text: '但沙吹进眼 令我极甚为难', time: 28 },
      { text: '无助无望无奈 曾立心想放弃', time: 32 },
      { text: '自制自我 在每日怨天怨地', time: 36 },
      { text: '情话情意情路 情尽都经过也是因你', time: 40 },
      { text: '留下我在昨日过活 但如死', time: 44 },
    ],
    snippet: '暗街灯也在想你',
    title: '想你',
  },
  {
    cover: coverLeftHand,
    id: 'left-and-right-hand',
    likes: 9041,
    lyrics: [
      { text: '不知道为何你会远走', time: 0 },
      { text: '不知道何时才再有对手', time: 4 },
      { text: '我的身心只适应你', time: 8 },
      { text: '没力气回头', time: 12 },
      { text: '不知道为何你会放手', time: 16 },
      { text: '只知道习惯抱你抱了太久', time: 20 },
      { text: '怕这双手一失去你', time: 24 },
      { text: '令动作颤抖', time: 28 },
      { text: '尚记得 左手边脸面', time: 32 },
      { text: '右手边 你紧靠身边', time: 36 },
      { text: '为何没力气去捉紧这一点火花', time: 40 },
      { text: '天高海深 有什么可拥有', time: 44 },
    ],
    snippet: '为何没力气去捉紧这一点火花',
    title: '左右手',
  },
]
