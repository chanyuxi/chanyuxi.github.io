interface MonologueQuoteProps {
  className: string
  lines: readonly string[]
  source: string
}

export function MonologueQuote({ className, lines, source }: MonologueQuoteProps) {
  return (
    <figure
      className={className + ' max-w-full min-[769px]:w-[calc(50%+8vw)]'}
      lang="zh-CN"
    >
      <blockquote className="mr-[-0.04em] font-serif text-lg leading-(--quote-leading) -tracking-display text-pretty text-ink/90 [--quote-leading:1.8] min-[769px]:text-xl sm:max-[768px]:text-[1.1875rem] xl:text-[1.375rem] dark:text-cream/90">
        {lines.map(line => <p key={line}>{line}</p>)}
      </blockquote>
      <figcaption className="mt-2.5 font-serif text-xs leading-normal text-playlist-snippet min-[769px]:mt-3 min-[769px]:text-[0.8125rem]">
        {source}
      </figcaption>
    </figure>
  )
}
