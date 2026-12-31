import type {
  CreatePostRequest,
  UpdatePostRequest,
} from '@chanyuxi/blog-contracts/posts'
import type { QueryClient } from '@tanstack/react-query'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useAuth } from '@/contexts/auth'

import { discoveryKeys, postMutationKeys, postQueryKeys } from './key'
import {
  requestCreatePost,
  requestDeletePost,
  requestPublishPost,
  requestUpdatePost,
} from './request'

export function useCreatePostMutation() {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  return useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: (data: CreatePostRequest) => requestCreatePost(data),
    mutationKey: postMutationKeys.create(),
    onSuccess: (post) => {
      if (user) {
        queryClient.setQueryData(postQueryKeys.editor(user.id, post.id), post)
        invalidateMine(queryClient, user.id)
      }
    },
  })
}

export function useDeletePostMutation(id: string) {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  return useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: () => requestDeletePost(id),
    mutationKey: postMutationKeys.delete(id),
    onSuccess: () => {
      if (!user) return

      const editorKey = postQueryKeys.editor(user.id, id)

      queryClient.removeQueries({ queryKey: editorKey })
      invalidateMine(queryClient, user.id)
      invalidatePublished(queryClient, id)
    },
  })
}

export function usePublishPostMutation() {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  return useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: ({ id, version }: { id: string, version: number }) =>
      requestPublishPost(id, version),
    mutationKey: postMutationKeys.publish(),
    onSuccess: (post, variables) => {
      if (user) {
        queryClient.invalidateQueries({
          queryKey: postQueryKeys.editor(user.id, variables.id),
        })

        invalidateMine(queryClient, user.id)
      }

      invalidatePublished(queryClient, post.id)
    },
  })
}

export function useUpdatePostMutation(id: string) {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  return useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: (data: UpdatePostRequest) => requestUpdatePost(id, data),
    mutationKey: postMutationKeys.update(id),
    onSuccess: (post) => {
      if (user) {
        const editorKey = postQueryKeys.editor(user.id, post.id)

        queryClient.setQueryData(editorKey, post)
        invalidateMine(queryClient, user.id)
      }

      if (post.status === 'published') {
        invalidatePublished(queryClient, post.id)
      }
    },
  })
}

function invalidateMine(queryClient: QueryClient, userId: string) {
  void queryClient.invalidateQueries({
    queryKey: postQueryKeys.minePages(userId),
  })
}

function invalidatePublished(queryClient: QueryClient, id: string) {
  void queryClient.invalidateQueries({ queryKey: discoveryKeys.hashtags })
  void queryClient.invalidateQueries({ queryKey: postQueryKeys.list() })
  void queryClient.invalidateQueries({ queryKey: postQueryKeys.detail(id) })
}
