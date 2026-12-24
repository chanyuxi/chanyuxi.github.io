import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'

import { Lyrics } from './components/lyrics'
// import { Monologue } from './components/monologue'
import { Playlist } from './components/playlist'
import { RecordButton } from './components/record-button'
import { SiteLikeButton } from './components/site-like-button'
import {
  DEFAULT_LYRIC_INDEX,
  DEFAULT_SONG_INDEX,
  songs,
} from './constants'

const HEADER_HEIGHT = 72

const recordCovers = songs.map(song => ({ id: song.id, src: song.cover }))

export default function Home() {
  const [playing, setPlaying] = useState(true)
  const [activeSongIndex, setActiveSongIndex] = useState(DEFAULT_SONG_INDEX)
  const [lyricIndex, setLyricIndex] = useState(DEFAULT_LYRIC_INDEX)
  const shouldReduceMotion = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const activeSong = songs[activeSongIndex]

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
      setPlaying(value => !value)
    }
    else {
      setActiveSongIndex(index)
      setLyricIndex(DEFAULT_LYRIC_INDEX)
      setPlaying(true)
    }

    revealHero()
  }

  return (
    <>
      <section className="scroll-mt-18 py-20" ref={heroRef}>
        <div className="base-container grid grid-cols-1 items-center gap-y-8 md:min-h-100 md:grid-cols-[1.1fr_0.9fr]">
          <div className="flex min-w-0 flex-col items-center gap-5 md:order-2">
            <RecordButton
              activeCoverId={activeSong.id}
              covers={recordCovers}
              onToggle={() => setPlaying(value => !value)}
              playing={playing}
            />
            <SiteLikeButton likes={activeSong.likes} />
          </div>

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              animate={{ opacity: 1 }}
              className="min-w-0 md:order-1"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key={activeSong.id}
              transition={{ duration: shouldReduceMotion ? 0 : 0.28 }}
            >
              <Lyrics currentIndex={lyricIndex} lyrics={activeSong.lyrics} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* <div className="base-container mt-36">
          <Monologue />
        </div> */}
      </section>

      <Playlist
        activeIndex={activeSongIndex}
        onSelect={handleSelectSong}
        playing={playing}
        songs={songs}
      />
    </>
  )
}
