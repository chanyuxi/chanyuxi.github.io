import { cn } from '@/libs/utils'

interface RecordButtonProps {
  activeCoverId: string
  covers: RecordCover[]
  onToggle: () => void
  playing: boolean
}

interface RecordCover {
  id: string
  src: string
}

export function RecordButton({ activeCoverId, covers, onToggle, playing }: RecordButtonProps) {
  return (
    <button
      aria-label={playing ? 'Pause record' : 'Play record'}
      className="relative aspect-square w-[clamp(10rem,48vw,12.5rem)] max-w-full cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:w-[clamp(14.5rem,21vw,17.5rem)]"
      onClick={onToggle}
      type="button"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden rounded-full bg-(image:--record-shell-background) shadow-(--record-shell-shadow) backdrop-blur-2xl backdrop-saturate-150"
      >
        <span className="relative grid size-1/2 place-items-center overflow-hidden rounded-full bg-linear-140 from-stone-100 via-stone-300 to-stone-200 shadow-(--record-label-shadow) dark:from-stone-700 dark:via-stone-800 dark:to-stone-900">
          <span
            className="absolute inset-0 data-paused:paused motion-safe:animate-[spin_14s_linear_infinite] motion-safe:transition-[rotate] motion-safe:duration-500 motion-safe:ease-out motion-safe:data-paused:rotate-[6.4deg]"
            data-paused={!playing || undefined}
          >
            {covers.map(({ id, src }) => (
              <img
                alt=""
                className={cn(
                  'absolute inset-0 size-full rounded-full object-cover transition-opacity duration-600 ease-out',
                  id === activeCoverId ? 'opacity-100' : 'opacity-0',
                )}
                decoding="async"
                draggable={false}
                key={id}
                src={src}
              />
            ))}
          </span>
          <span className="relative size-[6.36%] rounded-full bg-ink shadow-(--record-pin-shadow)" />
        </span>
      </span>
    </button>
  )
}
