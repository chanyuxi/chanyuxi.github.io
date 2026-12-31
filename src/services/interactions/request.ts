import type { CreateCommentRequest } from '@chanyuxi/blog-contracts/interactions'

import {
  boostIdSchema,
  boostListQuerySchema,
  boostListSchema,
  boostSchema,
  commentIdSchema,
  commentListQuerySchema,
  commentListSchema,
  commentReplyListSchema,
  commentSchema,
  createCommentRequestSchema,
  deleteBoostResponseSchema,
  deleteCommentResponseSchema,
  likeStateSchema,
  putBoostRequestSchema,
  viewerBoostSchema,
  withdrawBoostResponseSchema,
} from '@chanyuxi/blog-contracts/interactions'
import { postIdSchema } from '@chanyuxi/blog-contracts/posts'

import { del, get, parseRequest, post, put } from '@/api'

export interface BoostTarget {
  commentId?: string
  postId: string
}

export function requestBoosts(target: BoostTarget, cursor: string, signal?: AbortSignal) {
  return get(targetPath(target) + '/boosts', {
    params: parseRequest(boostListQuerySchema, { cursor }),
    responseSchema: boostListSchema,
    signal,
  })
}

export function requestCommentLike(postId: string, commentId: string, liked: boolean) {
  const path = targetPath({ commentId, postId }) + '/like'

  return liked ? put(path, undefined, { responseSchema: likeStateSchema }) : del(path, { responseSchema: likeStateSchema })
}

export function requestComments(postId: string, cursor?: string, signal?: AbortSignal) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return get(`/posts/${path}/comments`, {
    params: parseRequest(commentListQuerySchema, { cursor }),
    responseSchema: commentListSchema,
    signal,
  })
}

export function requestCreateComment(postId: string, data: CreateCommentRequest) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return post(`/posts/${path}/comments`, data, {
    requestSchema: createCommentRequestSchema,
    responseSchema: commentSchema,
  })
}

export function requestDeleteBoost(target: BoostTarget, id: string) {
  return del(targetPath(target) + '/boosts/' + parseRequest(boostIdSchema, id), {
    responseSchema: deleteBoostResponseSchema,
  })
}

export function requestDeleteComment(postId: string, commentId: string) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))
  const commentPath = encodeURIComponent(parseRequest(commentIdSchema, commentId))

  return del(`/posts/${path}/comments/${commentPath}`, {
    responseSchema: deleteCommentResponseSchema,
  })
}

export function requestLikePost(postId: string) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return put(`/posts/${path}/like`, undefined, {
    responseSchema: likeStateSchema,
  })
}

export function requestPostLikeState(postId: string, signal?: AbortSignal) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return get(`/posts/${path}/like`, {
    responseSchema: likeStateSchema,
    signal,
  })
}

export function requestReplies(postId: string, commentId: string, cursor: string, signal?: AbortSignal) {
  return get(targetPath({ commentId, postId }) + '/replies', {
    params: parseRequest(commentListQuerySchema, { cursor }),
    responseSchema: commentReplyListSchema,
    signal,
  })
}

export function requestSaveBoost(target: BoostTarget, body: string) {
  return put(targetPath(target) + '/boost', { body }, {
    requestSchema: putBoostRequestSchema,
    responseSchema: boostSchema,
  })
}

export function requestUnlikePost(postId: string) {
  const path = encodeURIComponent(parseRequest(postIdSchema, postId))

  return del(`/posts/${path}/like`, {
    responseSchema: likeStateSchema,
  })
}

export function requestViewerBoost(postId: string, signal?: AbortSignal) {
  return get(targetPath({ postId }) + '/boost', { responseSchema: viewerBoostSchema, signal })
}

export function requestWithdrawBoost(target: BoostTarget) {
  return del(targetPath(target) + '/boost', { responseSchema: withdrawBoostResponseSchema })
}

function targetPath({ commentId, postId }: BoostTarget) {
  const path = `/posts/${parseRequest(postIdSchema, postId)}`

  return commentId === undefined ? path : `${path}/comments/${parseRequest(commentIdSchema, commentId)}`
}
