import { POST_SLUG_MAX_LENGTH } from '@chanyuxi/blog-contracts/posts'

/**
 * Produces a stable, URL-safe-enough slug. Unicode letters are preserved so
 * Chinese titles still get a readable route; separators collapse to hyphens.
 */
export function toPostSlug(value: string) {
  const normalized = value
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-/, '')

  // Match the API's UTF-16 budget without splitting a supplementary character.
  let slug = ''
  for (const character of normalized) {
    if (slug.length + character.length > POST_SLUG_MAX_LENGTH) break
    slug += character
  }

  return slug.replace(/-$/, '') || 'post'
}
