import type { PostFilters } from './key'
import type { PostList } from '@chanyuxi/blog-contracts/posts'

import { useInfiniteQuery, useQuery } from '@tanstack/react-query'

import { useAuth } from '@/contexts/auth'

import { discoveryKeys, postQueryKeys } from './key'
import {
  requestCategories,
  requestHashtags,
  requestMyPosts,
  requestPost,
  requestPostEditor,
  requestPosts,
} from './request'

export function useCategoriesQuery() {
  return useQuery({
    meta: { skipGlobalHandler: true },
    queryFn: ({ signal }) => requestCategories(signal),
    queryKey: discoveryKeys.categories,
    staleTime: 60_000,
  })
}

export function useHashtagsQuery(search: string) {
  return useQuery({
    enabled: Boolean(search),
    meta: { skipGlobalHandler: true },
    queryFn: ({ signal }) => requestHashtags(search, signal),
    queryKey: discoveryKeys.suggestions(search),
    staleTime: 30_000,
  })
}

/** Paginated variant of "my posts" for the shared infinite-scroll trigger. */
export function useMyPostsInfiniteQuery() {
  const { user } = useAuth()

  return useInfiniteQuery<PostList>({
    enabled: Boolean(user),
    getNextPageParam: lastPage => lastPage.nextCursor,
    initialPageParam: undefined as string | undefined,
    meta: { skipGlobalHandler: true },
    queryFn: ({ pageParam, signal }) => requestMyPosts(pageParam as string | undefined, signal),
    queryKey: postQueryKeys.minePages(user?.id ?? 'anonymous'),
    staleTime: 10_000,
  })
}

export function usePostEditorQuery(id: string) {
  const { user } = useAuth()

  return useQuery({
    enabled: Boolean(id) && Boolean(user),
    meta: { skipGlobalHandler: true },
    queryFn: ({ signal }) => requestPostEditor(id, signal),
    queryKey: postQueryKeys.editor(user?.id ?? 'anonymous', id),
  })
}

export function usePostQuery(id: string) {
  return useQuery({
    enabled: Boolean(id),
    meta: { skipGlobalHandler: true },
    queryFn: ({ signal }) => requestPost(id, signal),
    queryKey: postQueryKeys.detail(id),
    staleTime: 30_000,
  })
}

export function usePostsInfiniteQuery(filters: PostFilters) {
  return useInfiniteQuery<PostList>({
    getNextPageParam: lastPage => lastPage.nextCursor,
    initialPageParam: undefined as string | undefined,
    meta: { skipGlobalHandler: true },
    queryFn: ({ pageParam, signal }) => requestPosts(filters, pageParam as string | undefined, signal),
    queryKey: postQueryKeys.listPages(filters),
    staleTime: 30_000,
  })
}
