import type {
  CreatePostRequest,
  UpdatePostRequest,
} from '@chanyuxi/blog-contracts/posts'

import {
  createPostRequestSchema,
  deletePostResponseSchema,
  postDetailSchema,
  postEditorSchema,
  postIdSchema,
  postListQuerySchema,
  postListSchema,
  postSummarySchema,
  publishPostRequestSchema,
  updatePostRequestSchema,
} from '@chanyuxi/blog-contracts/posts'

import { del, get, parseRequest, patch, post } from '@/api'

export function requestCreatePost(data: CreatePostRequest) {
  return post('/me/posts', data, {
    requestSchema: createPostRequestSchema,
    responseSchema: postEditorSchema,
  })
}

export function requestDeletePost(id: string) {
  return del(`/me/posts/${parseRequest(postIdSchema, id)}`, {
    responseSchema: deletePostResponseSchema,
  })
}

export function requestMyPosts(cursor?: string, signal?: AbortSignal) {
  return get('/me/posts', {
    params: parseRequest(postListQuerySchema, { cursor }),
    responseSchema: postListSchema,
    signal,
  })
}

export function requestPost(id: string, signal?: AbortSignal) {
  const path = encodeURIComponent(parseRequest(postIdSchema, id))

  return get(`/posts/${path}`, {
    responseSchema: postDetailSchema,
    signal,
  })
}

export function requestPostEditor(id: string, signal?: AbortSignal) {
  return get(`/me/posts/${parseRequest(postIdSchema, id)}`, {
    responseSchema: postEditorSchema,
    signal,
  })
}

export function requestPosts(
  cursor?: string,
  search = '',
  signal?: AbortSignal,
) {
  return get('/posts', {
    params: parseRequest(postListQuerySchema, { cursor, search }),
    responseSchema: postListSchema,
    signal,
  })
}

export function requestPublishPost(id: string, version: number) {
  return post(
    `/me/posts/${parseRequest(postIdSchema, id)}/publish`,
    { version },
    {
      requestSchema: publishPostRequestSchema,
      responseSchema: postSummarySchema,
    },
  )
}

export function requestUpdatePost(id: string, data: UpdatePostRequest) {
  return patch(`/me/posts/${parseRequest(postIdSchema, id)}`, data, {
    requestSchema: updatePostRequestSchema,
    responseSchema: postEditorSchema,
  })
}
