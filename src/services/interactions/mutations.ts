import type {
  CreateCommentRequest,
  LikeState,
} from '@chanyuxi/blog-contracts/interactions'
import type { PostList, PostSummary } from '@chanyuxi/blog-contracts/posts'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useAuth } from '@/contexts/auth'
import { postQueryKeys } from '@/services/posts/key'

import { interactionMutationKeys, interactionQueryKeys } from './key'
import {
  requestCreateComment,
  requestDeleteComment,
  requestLikePost,
  requestUnlikePost,
} from './request'

type CachedPosts = PostList | PostSummary
type CountPatch = Partial<Pick<PostSummary, 'commentCount' | 'likeCount'>>

export function useCreateCommentMutation(postId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: (data: CreateCommentRequest) => requestCreateComment(postId, data),
    mutationKey: interactionMutationKeys.createComment(postId),
    onSuccess: async () => {
      patchCachedPosts(queryClient, postId, post => ({
        commentCount: post.commentCount + 1,
      }))

      await queryClient.invalidateQueries({
        queryKey: interactionQueryKeys.comments(postId),
      })
    },
  })
}

export function useDeleteCommentMutation(postId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: ({ commentId }: { commentId: string, removedCount: number }) =>
      requestDeleteComment(postId, commentId),
    mutationKey: interactionMutationKeys.deleteComment(postId),
    onSuccess: async (_response, variables) => {
      patchCachedPosts(queryClient, postId, post => ({
        commentCount: Math.max(0, post.commentCount - variables.removedCount),
      }))

      await queryClient.invalidateQueries({
        queryKey: interactionQueryKeys.comments(postId),
      })
    },
  })
}

export function useSetPostLikeMutation(postId: string) {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  const queryKey = interactionQueryKeys.like(user?.id ?? 'anonymous', postId)

  return useMutation({
    mutationFn: ({ liked }: { liked: boolean }) =>
      liked ? requestLikePost(postId) : requestUnlikePost(postId),
    mutationKey: interactionMutationKeys.like(postId),
    onError: (_error, _variables, previous) => {
      if (previous) {
        queryClient.setQueryData(queryKey, previous)
      }
      else {
        queryClient.removeQueries({ queryKey })
      }
    },
    onMutate: async ({ liked }) => {
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData<LikeState>(queryKey)
      const current = previous
        ?? queryClient.getQueryData<PostSummary>(postQueryKeys.detail(postId))
      const likeCount = Math.max(0, (current?.likeCount ?? 0) + (liked ? 1 : -1))

      queryClient.setQueryData<LikeState>(queryKey, { likeCount, liked })

      return previous
    },
    onSuccess: (state) => {
      queryClient.setQueryData(queryKey, state)
      patchCachedPosts(queryClient, postId, () => ({
        likeCount: state.likeCount,
      }))
    },
  })
}

/**
 * Keep post summaries, detail views, and infinite lists in sync after a
 * count changes. Every cached post query lives under `postQueryKeys.all`.
 */
function patchCachedPosts(
  queryClient: ReturnType<typeof useQueryClient>,
  postId: string,
  patch: (post: PostSummary) => CountPatch,
) {
  queryClient.setQueriesData<CachedPosts>(
    { predicate: query => query.queryKey[0] === postQueryKeys.all[0] },
    (data) => {
      if (!data) return data

      if ('items' in data) {
        return {
          ...data,
          items: data.items.map(item =>
            item.id === postId ? { ...item, ...patch(item) } : item,
          ),
        }
      }

      return data.id === postId ? { ...data, ...patch(data) } : data
    },
  )
}
