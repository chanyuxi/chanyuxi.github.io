import type { CompiledMarkdownNode } from '@chanyuxi/blog-contracts/markdown'

import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ErrorMessage } from '@/components/common/error-message'
import { Alert } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { compileMarkdown } from '@/libs/markdown/compile'

import { PostContent } from '../../components/post-content'

interface MarkdownPreviewProps {
  active: boolean
  contentMd: string
}

export function MarkdownPreview({ active, contentMd }: MarkdownPreviewProps) {
  const { t } = useTranslation()
  const [compiledSource, setCompiledSource] = useState<null | string>(null)
  const [content, setContent] = useState<CompiledMarkdownNode[]>([])
  const [error, setError] = useState<null | string>(null)
  const [isCompiling, setIsCompiling] = useState(false)

  // Derived during render: an empty source renders the empty branch without
  // touching state, so the effect below only ever schedules async work.
  const isEmpty = !contentMd.trim()

  useEffect(() => {
    if (!active || isEmpty || contentMd === compiledSource) return

    let current = true

    // Adaptive debounce: long documents wait longer between compiles so
    // typing stays smooth while the pipeline catches up.
    const delay = Math.max(180, Math.min(600, Math.round(contentMd.length / 200)))

    const timer = window.setTimeout(() => {
      setIsCompiling(true)

      compileMarkdown(contentMd, {
        mode: 'post',
        sanitize: true,
      })
        .then((nodes) => {
          if (!current) return

          setContent(nodes)
          setCompiledSource(contentMd)
          setError(null)
        })
        .catch((reason: unknown) => {
          if (!current) return

          setError(
            reason instanceof Error
              ? reason.message
              : 'previewFailed',
          )
        })
        .finally(() => {
          if (current) setIsCompiling(false)
        })
    }, delay)

    return () => {
      current = false
      window.clearTimeout(timer)
    }
  }, [active, compiledSource, contentMd, isEmpty])

  if (isEmpty) {
    return (
      <p className="text-sm text-foreground/80">{t('editor.emptyPreview')}</p>
    )
  }

  if (error) {
    return (
      <Alert><ErrorMessage message={error} /></Alert>
    )
  }

  const showSkeleton = compiledSource !== contentMd && content.length === 0

  return (
    <div className="relative min-h-full">
      {isCompiling && content.length > 0
        ? (
            // Slim progress hint while an already rendered preview recompiles.
            <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-0.5 overflow-hidden">
              <div className="size-full bg-hairline-strong motion-safe:animate-pulse" />
            </div>
          )
        : null}
      {showSkeleton
        ? (
            <div aria-hidden="true" className="space-y-4">
              <Skeleton className="h-8 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          )
        : (
            <PostContent content={content} />
          )}
    </div>
  )
}
