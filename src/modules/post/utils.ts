import type { PostAuthor } from '@chanyuxi/blog-contracts/posts'

export function formatPostDate(value: string, locale: string) {
  return new Date(value).toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function getAuthorName(author: PostAuthor, fallback: string) {
  return author.displayName?.trim() || fallback
}
