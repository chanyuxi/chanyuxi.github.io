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
  postSlugSchema,
  postSummarySchema,
  publishPostRequestSchema,
  updatePostRequestSchema,
} from '@chanyuxi/blog-contracts/posts'

import { del, get, parseRequest, patch, post } from '@/api'

export function requestCreatePost(data: CreatePostRequest) {
  return post('/api/me/posts', data, {
    requestSchema: createPostRequestSchema,
    responseSchema: postEditorSchema,
  })
}

export function requestDeletePost(id: string) {
  return del(`/api/me/posts/${parseRequest(postIdSchema, id)}`, {
    responseSchema: deletePostResponseSchema,
  })
}

export function requestMyPosts(cursor?: string, signal?: AbortSignal) {
  return get('/api/me/posts', {
    params: parseRequest(postListQuerySchema, { cursor }),
    responseSchema: postListSchema,
    signal,
  })
}

export function requestPost(slug: string, signal?: AbortSignal) {
  const path = encodeURIComponent(parseRequest(postSlugSchema, slug))
  return get(`/api/posts/${path}`, {
    responseSchema: postDetailSchema,
    signal,
  })
}

export function requestPostEditor(id: string, signal?: AbortSignal) {
  return get(`/api/me/posts/${parseRequest(postIdSchema, id)}`, {
    responseSchema: postEditorSchema,
    signal,
  })
}

export function requestPosts(
  cursor?: string,
  search = '',
  signal?: AbortSignal,
) {
  return get('/api/posts', {
    params: parseRequest(postListQuerySchema, { cursor, search }),
    responseSchema: postListSchema,
    signal,
  })
}

export function requestPublishPost(id: string, version: number) {
  return post(
    `/api/me/posts/${parseRequest(postIdSchema, id)}/publish`,
    { version },
    {
      requestSchema: publishPostRequestSchema,
      responseSchema: postSummarySchema,
    },
  )
}

export function requestUpdatePost(id: string, data: UpdatePostRequest) {
  return patch(`/api/me/posts/${parseRequest(postIdSchema, id)}`, data, {
    requestSchema: updatePostRequestSchema,
    responseSchema: postEditorSchema,
  })
}
