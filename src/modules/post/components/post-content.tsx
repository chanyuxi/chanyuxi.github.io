import type { CompiledMarkdownNode } from '@chanyuxi/blog-contracts/markdown'

import CompiledMarkdown from '@/components/common/compiled-markdown'
import { cn } from '@/libs/utils'

interface PostContentProps {
  className?: string
  content: CompiledMarkdownNode[]
}

export function PostContent({ className, content }: PostContentProps) {
  return (
    <article className={cn(
      'prose max-w-none min-w-0 wrap-anywhere prose-stone dark:prose-invert',
      'prose-headings:font-serif prose-headings:font-light prose-blockquote:border-l prose-pre:rounded-sm prose-pre:bg-dark-elevated prose-pre:text-stone-100 prose-table:my-0 prose-table:wrap-normal prose-img:rounded-none',
      // Keep the pre element as the single surface and scroll container for highlighted code.
      '[&_pre>code.hljs]:overflow-visible! [&_pre>code.hljs]:bg-transparent! [&_pre>code.hljs]:p-0!',
      className,
    )}
    >
      <CompiledMarkdown
        content={content}
        scrollableTables
      />
    </article>
  )
}
