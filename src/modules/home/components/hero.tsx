import type { Song } from '../config'
import type { RefObject } from 'react'

import { AnimatePresence, motion } from 'motion/react'

import { songs } from '../config'

import { Lyrics } from './lyrics'
import { RecordButton } from './record-button'
import { SiteLikeButton } from './site-like-button'

interface HeroProps {
  activeSong: Song
  heroRef: RefObject<HTMLElement | null>
  lyricIndex: number
  onTogglePlaying: () => void
  playing: boolean
  shouldReduceMotion: boolean | null
}

const recordCovers = songs.map(song => ({ id: song.id, src: song.cover }))

export function Hero({
  activeSong,
  heroRef,
  lyricIndex,
  onTogglePlaying,
  playing,
  shouldReduceMotion,
}: HeroProps) {
  return (
    <section
      className="scroll-mt-18 py-20"
      ref={heroRef}
    >
      <div className="base-container grid grid-cols-1 items-center gap-y-8 md:min-h-100 md:grid-cols-[1.1fr_0.9fr]">
        <div className="flex min-w-0 flex-col items-center gap-5 md:order-2">
          <RecordButton
            activeCoverId={activeSong.id}
            covers={recordCovers}
            onToggle={onTogglePlaying}
            playing={playing}
          />
          <SiteLikeButton />
        </div>

        <AnimatePresence
          initial={false}
          mode="wait"
        >
          <motion.div
            animate={{ opacity: 1 }}
            className="min-w-0 md:order-1"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            key={activeSong.id}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28 }}
          >
            <Lyrics
              currentIndex={lyricIndex}
              lyrics={activeSong.lyrics}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
