import type { PostListQuery } from '@chanyuxi/blog-contracts/posts'

export type PostFilters = Pick<PostListQuery, 'category' | 'hashtag' | 'search'>

export const discoveryKeys = {
  categories: ['categories'] as const,
  hashtags: ['hashtags'] as const,
  suggestions: (search: string) => [...discoveryKeys.hashtags, search] as const,
}

export const postQueryKeys = {
  all: ['posts'] as const,
  detail: (id: string) => [...postQueryKeys.all, 'detail', id] as const,
  // Private data is scoped by user id so one account's cached posts can
  // never render for another signed-in account.
  editor: (userId: string, id: string) =>
    [...postQueryKeys.all, 'editor', userId, id] as const,
  list: () => [...postQueryKeys.all, 'list'] as const,
  listPages: (filters: PostFilters) => [...postQueryKeys.list(), 'pages', filters] as const,
  minePages: (userId: string) =>
    [...postQueryKeys.all, 'mine', userId, 'pages'] as const,
}

export const postMutationKeys = {
  create: () => [...postQueryKeys.all, 'create'] as const,
  delete: (id: string) => [...postQueryKeys.all, 'delete', id] as const,
  publish: () => [...postQueryKeys.all, 'publish'] as const,
  update: (id: string) => [...postQueryKeys.all, 'update', id] as const,
}
