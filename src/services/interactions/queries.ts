import type { CommentList, CommentReplyList } from '@chanyuxi/blog-contracts/interactions'

import { useInfiniteQuery, useQuery } from '@tanstack/react-query'

import { useAuth } from '@/contexts/auth'

import { interactionQueryKeys } from './key'
import { requestComments, requestPostLikeState, requestReplies } from './request'

export function useCommentsInfiniteQuery(postId: string) {
  const { status, user } = useAuth()

  return useInfiniteQuery<CommentList>({
    enabled: Boolean(postId) && status !== 'loading',
    getNextPageParam: lastPage => lastPage.nextCursor,
    initialPageParam: undefined as string | undefined,
    meta: { skipGlobalHandler: true },
    queryFn: ({ pageParam, signal }) =>
      requestComments(postId, pageParam as string | undefined, signal),
    queryKey: interactionQueryKeys.threads(postId, user?.id ?? 'anonymous'),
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

export function useRepliesQuery(postId: string, root: string, cursor: null | string, expanded: boolean) {
  const { user } = useAuth()

  return useInfiniteQuery({
    enabled: expanded && !!cursor,
    getNextPageParam: (lastPage: CommentReplyList) => lastPage.nextCursor,
    initialPageParam: cursor ?? '',
    meta: { skipGlobalHandler: true },
    queryFn: ({ pageParam, signal }) => requestReplies(postId, root, pageParam, signal),
    queryKey: [...interactionQueryKeys.replies(postId, user?.id ?? 'anonymous', root), cursor],
  })
}
