import type {
  CommentList,
  CommentReplyList,
  CreateCommentRequest,
  LikeState,
} from '@chanyuxi/blog-contracts/interactions'
import type { PostDetail, PostList, PostSummary } from '@chanyuxi/blog-contracts/posts'
import type { InfiniteData } from '@tanstack/react-query'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useAuth } from '@/contexts/auth'
import { postQueryKeys } from '@/services/posts/key'

import { interactionMutationKeys, interactionQueryKeys } from './key'
import {
  requestCommentLike,
  requestCreateComment,
  requestDeleteComment,
  requestLikePost,
  requestUnlikePost,
} from './request'

type CachedPosts = InfiniteData<PostList> | PostDetail | PostSummary
type CountPatch = Partial<Pick<PostDetail, 'boostCount' | 'boostPreview' | 'commentCount' | 'likeCount'>>

/**
 * Keep post summaries, detail views, and infinite lists in sync after a
 * count changes. Every cached post query lives under `postQueryKeys.all`.
 */
export function patchCachedPosts(
  queryClient: ReturnType<typeof useQueryClient>,
  postId: string,
  patch: (post: PostDetail | PostSummary) => CountPatch,
) {
  queryClient.setQueriesData<CachedPosts>(
    { predicate: query => query.queryKey[0] === postQueryKeys.all[0] },
    (data) => {
      if (!data) return data

      if ('pages' in data) {
        return {
          ...data,
          pages: data.pages.map(page => ({
            ...page,
            items: page.items.map(item => item.id === postId ? { ...item, ...patch(item) } : item),
          })),
        }
      }

      return data.id === postId ? { ...data, ...patch(data) } : data
    },
  )
}

export function useCommentLike(postId: string) {
  const { user } = useAuth()
  const client = useQueryClient()
  const viewer = user?.id ?? 'anonymous'

  return useMutation({
    mutationFn: ({ id, liked }: { id: string, liked: boolean, rootId: null | string }) =>
      requestCommentLike(postId, id, liked),
    onSuccess: (state, { id, rootId }) => {
      client.setQueryData<InfiniteData<CommentList>>(interactionQueryKeys.threads(postId, viewer), data => data && ({
        ...data,
        pages: data.pages.map(page => ({
          ...page,
          items: page.items.map((thread) => {
            if (thread.id === id) return { ...thread, ...state }

            if (thread.id !== rootId) return thread

            return { ...thread, replies: thread.replies.map(item => item.id === id ? { ...item, ...state } : item) }
          }),
        })),
      }))

      if (!rootId) return
      client.setQueriesData<InfiniteData<CommentReplyList>>({ queryKey: interactionQueryKeys.replies(postId, viewer, rootId) }, data => data && ({
        ...data,
        pages: data.pages.map(page => ({
          ...page,
          items: page.items.map(item => item.id === id ? { ...item, ...state } : item),
        })),
      }))
    },
  })
}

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
