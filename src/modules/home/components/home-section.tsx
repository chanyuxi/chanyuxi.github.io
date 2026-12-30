import type { ReactNode } from 'react'

interface HomeSectionProps {
  children: ReactNode
  headingId: string
  title: string
}

export function HomeSection({ children, headingId, title }: HomeSectionProps) {
  return (
    <section aria-labelledby={headingId}>
      <div className="base-container flex flex-col gap-7 min-[769px]:gap-9">
        <h2
          className="flex items-baseline gap-3 font-serif text-3xl leading-none font-normal tracking-section text-ink sm:text-4xl dark:text-cream"
          id={headingId}
          lang="zh-CN"
        >
          <span
            aria-hidden="true"
            className="text-[0.75em] text-playlist-accent"
          >
            #
          </span>
          <span>{title}</span>
        </h2>
        {children}
      </div>
    </section>
  )
}
