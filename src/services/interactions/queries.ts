import type { CommentList } from '@chanyuxi/blog-contracts/interactions'

import { useInfiniteQuery, useQuery } from '@tanstack/react-query'

import { useAuth } from '@/contexts/auth'

import { interactionQueryKeys } from './key'
import { requestComments, requestPostLikeState } from './request'

export function useCommentsInfiniteQuery(postId: string) {
  return useInfiniteQuery<CommentList>({
    enabled: Boolean(postId),
    getNextPageParam: lastPage => lastPage.nextCursor,
    initialPageParam: undefined as string | undefined,
    meta: { skipGlobalHandler: true },
    queryFn: ({ pageParam, signal }) =>
      requestComments(postId, pageParam as string | undefined, signal),
    queryKey: interactionQueryKeys.comments(postId),
    staleTime: 30_000,
  })
}

export function usePostLikeQuery(postId: string, enabled: boolean) {
  const { user } = useAuth()

  return useQuery({
    enabled: enabled && Boolean(postId) && Boolean(user),
    meta: { skipGlobalHandler: true },
    queryFn: ({ signal }) => requestPostLikeState(postId, signal),
    queryKey: interactionQueryKeys.like(user?.id ?? 'anonymous', postId),
    staleTime: 30_000,
  })
}
