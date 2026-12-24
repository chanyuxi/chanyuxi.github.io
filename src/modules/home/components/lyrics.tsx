import ZeoSevenFont from '@/components/common/zeoseven-font'
import { cn } from '@/libs/utils'

interface LyricsProps {
  currentIndex: number
  lyrics: { text: string, time: number }[]
  onSeekLine?: (index: number) => void
}

export function Lyrics({ currentIndex, lyrics, onSeekLine }: LyricsProps) {
  return (
    <div className="h-[calc(7*var(--line))] min-w-0 overflow-hidden mask-[linear-gradient(transparent,black_18%,black_82%,transparent)] font-lyrics [--line:2.5rem] md:order-1 md:[--line:3rem]">
      <ZeoSevenFont name="lyrics" />
      <div
        className="motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-in-out"
        style={{ transform: `translateY(calc(${3 - currentIndex} * var(--line)))` }}
      >
        {lyrics.map(({ text, time }, index) => {
          const distance = Math.abs(index - currentIndex)

          return (
            <button
              aria-current={distance === 0 || undefined}
              className={cn(
                'block h-(--line) w-full truncate text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring enabled:cursor-pointer motion-safe:transition-[color,opacity,font-size] motion-safe:duration-600',
                distance === 0
                  ? 'text-[1.375rem]/7 font-bold text-primary lg:text-[1.625rem]/8'
                  : 'text-lg/6 text-muted-foreground lg:text-xl',
                distance === 2 && 'opacity-75',
                distance >= 3 && 'opacity-60',
              )}
              disabled={!onSeekLine}
              key={time}
              onClick={() => onSeekLine?.(index)}
              tabIndex={distance > 3 ? -1 : undefined}
              type="button"
            >
              {text}
            </button>
          )
        })}
      </div>
    </div>
  )
}
