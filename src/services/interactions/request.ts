import type { CreateCommentRequest } from '@chanyuxi/blog-contracts/interactions'

import {
  commentIdSchema,
  commentListQuerySchema,
  commentListSchema,
  commentSchema,
  createCommentRequestSchema,
  deleteCommentResponseSchema,
  likeStateSchema,
} from '@chanyuxi/blog-contracts/interactions'
import { postIdSchema } from '@chanyuxi/blog-contracts/posts'

import { del, get, parseRequest, post, put } from '@/api'

export function requestComments(postId: string, cursor?: string, signal?: AbortSignal) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return get(`/api/posts/${path}/comments`, {
    params: parseRequest(commentListQuerySchema, { cursor }),
    responseSchema: commentListSchema,
    signal,
  })
}

export function requestCreateComment(postId: string, data: CreateCommentRequest) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return post(`/api/posts/${path}/comments`, data, {
    requestSchema: createCommentRequestSchema,
    responseSchema: commentSchema,
  })
}

export function requestDeleteComment(postId: string, commentId: string) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))
  const commentPath = encodeURIComponent(parseRequest(commentIdSchema, commentId))

  return del(`/api/posts/${path}/comments/${commentPath}`, {
    responseSchema: deleteCommentResponseSchema,
  })
}

export function requestLikePost(postId: string) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return put(`/api/posts/${path}/like`, undefined, {
    responseSchema: likeStateSchema,
  })
}

export function requestPostLikeState(postId: string, signal?: AbortSignal) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return get(`/api/posts/${path}/like`, {
    responseSchema: likeStateSchema,
    signal,
  })
}

export function requestUnlikePost(postId: string) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return del(`/api/posts/${path}/like`, {
    responseSchema: likeStateSchema,
  })
}
