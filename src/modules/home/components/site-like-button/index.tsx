import type { CSSProperties } from 'react'

import Heart from '~icons/lucide/heart'
import { useCallback, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'

import { useSiteLikes } from './use-site-likes'

interface FlyingHeart {
  duration: number
  id: number
  rotate: number
  x: number
  y: number
}

interface FlyingHeartsProps {
  hearts: FlyingHeart[]
  onComplete: (id: number) => void
}

interface SiteLikeButtonProps {
  likes: number
}

export function SiteLikeButton({ likes }: SiteLikeButtonProps) {
  const { i18n, t } = useTranslation()
  const locale = i18n.language
  const {
    count,
    hasLikedToday,
    isLoading,
    isSubmitting,
    like,
  } = useSiteLikes()
  const [hearts, setHearts] = useState<FlyingHeart[]>([])
  const nextHeartIdRef = useRef(0)
  const baselineCountRef = useRef<null | number>(null)

  if (baselineCountRef.current === null && count !== null) {
    baselineCountRef.current = count
  }

  const addedLikes = count === null || baselineCountRef.current === null
    ? 0
    : Math.max(0, count - baselineCountRef.current)
  const formattedCount = (likes + addedLikes).toLocaleString(locale)

  const handleClick = () => {
    nextHeartIdRef.current += 1

    const heart: FlyingHeart = {
      duration: 1.2 + Math.random() * 0.4,
      id: nextHeartIdRef.current,
      rotate: (Math.random() - 0.5) * 36,
      x: (Math.random() - 0.5) * 72,
      y: -(56 + Math.random() * 28),
    }

    setHearts(current => [...current, heart])
    like()
  }

  const removeHeart = useCallback((id: number) => {
    setHearts(current => current.filter(heart => heart.id !== id))
  }, [])

  return (
    <Button
      aria-busy={isLoading || isSubmitting}
      aria-label={t('home.likes', { value: formattedCount })}
      aria-pressed={hasLikedToday}
      className="relative text-muted-foreground hover:text-foreground"
      onClick={handleClick}
      size="sm"
      type="button"
      variant="secondary"
    >
      <Heart
        className={hasLikedToday
          ? 'fill-current transition-colors duration-300'
          : 'fill-transparent transition-colors duration-300'}
        data-icon="inline-start"
      />
      <span
        aria-live="polite"
        className="inline-flex min-w-4 justify-end text-right tabular-nums"
      >
        <span className="translate-y-px sm:translate-y-0">{formattedCount}</span>
      </span>
      <FlyingHearts hearts={hearts} onComplete={removeHeart} />
    </Button>
  )
}

function FlyingHearts({ hearts, onComplete }: FlyingHeartsProps) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-visible"
    >
      {hearts.map((heart) => {
        const style = {
          '--flying-heart-duration': `${heart.duration}s`,
          '--flying-heart-rotate': `${heart.rotate}deg`,
          '--flying-heart-x': `${heart.x}px`,
          '--flying-heart-y': `${heart.y}px`,
        } as CSSProperties

        return (
          <span
            className="absolute inline-flex text-foreground motion-safe:animate-[flying-heart_var(--flying-heart-duration)_ease-out_forwards] motion-reduce:animate-[flying-heart-reduced_300ms_ease-out_forwards]"
            key={heart.id}
            onAnimationEnd={() => onComplete(heart.id)}
            style={style}
          >
            <Heart className="size-4 fill-current" />
          </span>
        )
      })}
    </span>
  )
}
