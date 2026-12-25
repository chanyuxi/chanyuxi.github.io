import type { Song } from '../config'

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

        <div className="mt-8 flex flex-col gap-1.5 sm:mt-10 md:mt-12 md:grid md:grid-cols-3 md:gap-6">
          {songs.map((song, index) => {
            const isActive = index === activeIndex

            return (
              <button
                aria-pressed={isActive}
                className={cn(
                  'group relative flex w-full cursor-pointer items-center gap-4 rounded-none px-3 py-2.5 text-left transition-[background-color,box-shadow] duration-300 outline-none select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:h-23.75 md:items-stretch md:gap-0 md:p-0 md:backdrop-blur-[18px] md:backdrop-saturate-140',
                  isActive
                    ? 'bg-white/65 shadow-playlist-card dark:bg-warm-white/10'
                    : 'hover:bg-white/35 focus-visible:bg-white/35 active:bg-white/45 md:bg-white/45 md:shadow-playlist-card md:hover:bg-white/60 md:focus-visible:bg-white/60 dark:hover:bg-warm-white/10 dark:focus-visible:bg-warm-white/10 dark:md:bg-warm-white/5 dark:md:hover:bg-warm-white/10 dark:md:focus-visible:bg-warm-white/10',
                )}
                key={song.id}
                onClick={() => onSelect(index)}
                type="button"
              >
                <span className="relative size-14 shrink-0 overflow-hidden rounded-none md:size-23.75">
                  <img
                    alt=""
                    className={cn(
                      'size-full object-cover transition-[filter,transform] duration-500 ease-out',
                      isActive
                        ? 'grayscale-0'
                        : 'md:group-hover:scale-1.03 grayscale-85 group-hover:grayscale-0 group-focus-visible:grayscale-0',
                    )}
                    decoding="async"
                    draggable={false}
                    loading="lazy"
                    src={song.cover}
                  />
                </span>

                <span className="flex min-w-0 flex-1 flex-col justify-center text-left md:py-2 md:pl-5">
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
                  <span className="mt-1 truncate text-xs leading-5 text-playlist-snippet md:mt-1.5 md:text-[13px]">
                    {song.snippet}
                  </span>
                </span>

                <span
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center self-center transition-colors duration-300 md:mr-4',
                    !isActive && 'text-playlist-snippet group-hover:text-ink group-focus-visible:text-ink dark:group-hover:text-cream dark:group-focus-visible:text-cream',
                  )}
                >
                  {isActive
                    ? (
                        <span
                          aria-hidden="true"
                          className="flex h-3.5 items-end gap-0.75"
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
                      )
                    : (
                        <Play
                          aria-hidden="true"
                          className="size-3.5 translate-x-px fill-current opacity-80"
                        />
                      )}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
