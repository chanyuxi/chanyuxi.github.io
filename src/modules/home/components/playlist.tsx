import type { Song } from '../config'

import Pause from '~icons/lucide/pause'
import Play from '~icons/lucide/play'

import { cn } from '@/libs/utils'

interface PlaylistProps {
  activeIndex: number
  onSelect: (index: number) => void
  playing: boolean
  songs: Song[]
}

const equalizerBars = [
  { delay: '0s', duration: '900ms', height: 'h-1/2', id: 'slow' },
  { delay: '-0.3s', duration: '760ms', height: 'h-full', id: 'fast' },
  { delay: '-0.55s', duration: '1040ms', height: 'h-2/3', id: 'mid' },
]

export function Playlist({ activeIndex, onSelect, playing, songs }: PlaylistProps) {
  return (
    <section
      aria-labelledby="playlist-heading"
      className="pt-2 pb-28 sm:pb-32 lg:pb-36"
    >
      <div className="base-container">
        <h2
          aria-label="# 愿你决定"
          className="flex items-baseline gap-3 font-serif text-3xl leading-none font-normal tracking-section text-ink sm:text-4xl dark:text-cream"
          id="playlist-heading"
        >
          <span aria-hidden="true">#</span>
          <span>愿你决定</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-3">
          {songs.map((song, index) => {
            const isActive = index === activeIndex

            return (
              <button
                aria-pressed={isActive}
                className={cn(
                  'group relative flex h-20 w-full cursor-pointer items-stretch overflow-hidden rounded-none border-0 bg-white/45 p-0 text-left shadow-playlist-card backdrop-blur-[18px] backdrop-saturate-140 transition-[background-color] duration-300 outline-none select-none md:h-23.75 dark:bg-warm-white/5',
                  isActive
                    ? 'bg-white/65 dark:bg-warm-white/10'
                    : 'hover:bg-white/58 focus-visible:bg-white/58 dark:hover:bg-warm-white/10 dark:focus-visible:bg-warm-white/10',
                )}
                key={song.id}
                onClick={() => onSelect(index)}
                type="button"
              >
                <span className="relative size-20 shrink-0 overflow-hidden rounded-none md:size-23.75">
                  <img
                    alt=""
                    className={cn(
                      'size-full rounded-none object-cover transition-[filter] duration-500 ease-out',
                      isActive
                        ? 'grayscale-0'
                        : 'grayscale-85 group-hover:grayscale-0 group-focus-visible:grayscale-0',
                    )}
                    decoding="async"
                    draggable={false}
                    loading="lazy"
                    src={song.cover}
                  />
                  <span className="pointer-events-none absolute inset-0 grid place-items-center">
                    <span className="grid size-8 place-items-center rounded-full bg-black/50 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      {isActive && playing
                        ? <Pause aria-hidden="true" className="size-3.5 fill-current" />
                        : <Play aria-hidden="true" className="size-3.5 translate-x-px fill-current" />}
                    </span>
                  </span>
                </span>

                <span className="flex min-w-0 flex-1 flex-col justify-center py-2 pr-10 pl-5.5 text-left">
                  <span
                    className={cn(
                      'truncate font-serif text-[17px] leading-tight transition-colors duration-300 md:text-xl',
                      isActive
                        ? 'text-ink dark:text-cream'
                        : 'text-playlist-title group-hover:text-ink group-focus-visible:text-ink dark:group-hover:text-cream dark:group-focus-visible:text-cream',
                    )}
                  >
                    {song.title}
                  </span>
                  <span className="mt-1.5 truncate text-[13px] leading-5 text-playlist-snippet">
                    {song.snippet}
                  </span>
                </span>

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 flex h-3.5 -translate-y-1/2 items-end gap-0.75 md:right-5"
                  >
                    {equalizerBars.map(bar => (
                      <span
                        className={cn(
                          'w-0.75 rounded-none motion-safe:animate-[equalizer-bar_900ms_ease-in-out_infinite]',
                          bar.height,
                          playing
                            ? 'bg-playlist-accent'
                            : 'bg-playlist-accent-muted',
                        )}
                        key={bar.id}
                        style={{
                          animationDelay: bar.delay,
                          animationDuration: bar.duration,
                          animationPlayState: playing ? 'running' : 'paused',
                        }}
                      />
                    ))}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
