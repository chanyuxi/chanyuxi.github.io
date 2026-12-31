import type { PostSummary } from '@chanyuxi/blog-contracts/posts'

import { Link, useLocation } from 'react-router'

import { badgeVariants } from '@/components/ui/badge'

export function PostTopics({ post }: { post: PostSummary }) {
  const location = useLocation()
  const params = location.pathname === '/post' ? location.search : ''

  function target(key: 'category' | 'hashtag', value: string) {
    const next = new URLSearchParams(params)

    next.delete('cursor')
    next.set(key, value)

    return '/post?' + next.toString()
  }

  if (!post.category && !post.hashtags.length) return null

  return (
    <div className="relative flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-sm wrap-anywhere">
      {post.category && (
        <Link
          className={badgeVariants({ className: 'font-medium underline-offset-2 hover:underline', variant: 'category' })}
          data-category={post.category.slug}
          to={target('category', post.category.slug)}
        >
          {post.category.name}
        </Link>
      )}
      {post.hashtags.map(name => (
        <Link
          className="text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 dark:text-blue-400"
          key={name}
          to={target('hashtag', name)}
        >
          #
          {name}
        </Link>
      ))}
    </div>
  )
}
