import { useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'

import {
  DEFAULT_LYRIC_INDEX,
  songs,
} from '../config'

const HEADER_HEIGHT = 72

export function useHome() {
  const [playing, setPlaying] = useState(true)
  const [activeSongIndex, setActiveSongIndex] = useState(() => Math.floor(Math.random() * songs.length))
  const [lyricIndex, setLyricIndex] = useState(DEFAULT_LYRIC_INDEX)
  const shouldReduceMotion = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const activeSong = songs[activeSongIndex]

  const togglePlaying = () => {
    setPlaying(value => !value)
  }

  const revealHero = () => {
    const hero = heroRef.current

    if (!hero) return

    const rect = hero.getBoundingClientRect()
    const isHeroInViewport = rect.bottom > HEADER_HEIGHT && rect.top < window.innerHeight

    if (isHeroInViewport) return

    hero.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const handleSelectSong = (index: number) => {
    if (index === activeSongIndex) {
      togglePlaying()
    }
    else {
      setActiveSongIndex(index)
      setLyricIndex(DEFAULT_LYRIC_INDEX)
      setPlaying(true)
    }

    revealHero()
  }

  return {
    activeSong,
    activeSongIndex,
    handleSelectSong,
    heroRef,
    lyricIndex,
    playing,
    shouldReduceMotion,
    togglePlaying,
  }
}
