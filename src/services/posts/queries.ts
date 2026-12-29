import type { PostList } from '@chanyuxi/blog-contracts/posts'

import { useInfiniteQuery, useQuery } from '@tanstack/react-query'

import { useAuth } from '@/contexts/auth'

import { postQueryKeys } from './key'
import {
  requestMyPosts,
  requestPost,
  requestPostEditor,
  requestPosts,
} from './request'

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

export function usePostQuery(slug: string) {
  return useQuery({
    enabled: Boolean(slug),
    meta: { skipGlobalHandler: true },
    queryFn: ({ signal }) => requestPost(slug, signal),
    queryKey: postQueryKeys.detail(slug),
    staleTime: 30_000,
  })
}

export function usePostsInfiniteQuery(search = '') {
  const term = search.trim()

  return useInfiniteQuery<PostList>({
    getNextPageParam: lastPage => lastPage.nextCursor,
    initialPageParam: undefined as string | undefined,
    meta: { skipGlobalHandler: true },
    queryFn: ({ pageParam, signal }) => requestPosts(pageParam as string | undefined, term, signal),
    queryKey: postQueryKeys.listPages(term),
    staleTime: 30_000,
  })
}
