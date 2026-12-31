import type { PostEditor } from '@chanyuxi/blog-contracts/posts'

export interface PostDraft {
  categoryId: null | string
  contentMd: string
  description: string
  hashtags: string[]
  title: string
}

export const EMPTY_DRAFT: PostDraft = {
  categoryId: null,
  contentMd: '',
  description: '',
  hashtags: [],
  title: '',
}

export function draftFromPost(post: PostEditor): PostDraft {
  return {
    categoryId: post.category?.id ?? null,
    contentMd: post.contentMd,
    description: post.description ?? '',
    hashtags: post.hashtags,
    title: post.title,
  }
}

export function isSameDraft(left: PostDraft, right: PostDraft) {
  return left.contentMd === right.contentMd
    && left.description === right.description
    && left.categoryId === right.categoryId
    && sameHashtags(left.hashtags, right.hashtags)
    && left.title === right.title
}

/**
 * Applies a save response without discarding edits typed while the request
 * was in flight: fields changed since the submitted snapshot win locally.
 */
export function mergeDraftAfterSave(
  current: PostDraft,
  submitted: PostDraft,
  saved: PostEditor,
): PostDraft {
  const server = draftFromPost(saved)

  const pick = <K extends keyof PostDraft>(key: K): PostDraft[K] =>
    current[key] === submitted[key] ? server[key] : current[key]

  return {
    categoryId: pick('categoryId'),
    contentMd: pick('contentMd'),
    description: pick('description'),
    hashtags: sameHashtags(current.hashtags, submitted.hashtags) ? server.hashtags : current.hashtags,
    title: pick('title'),
  }
}

export function sameHashtags(left: string[], right: string[]) {
  return left.length === right.length && left.every((name, index) => name === right[index])
}
