import type { PostFilters } from './key'
import type {
  CreatePostRequest,
  UpdatePostRequest,
} from '@chanyuxi/blog-contracts/posts'

import {
  authorPostListQuerySchema,
  categoryListSchema,
  createPostRequestSchema,
  deletePostResponseSchema,
  hashtagListQuerySchema,
  hashtagListSchema,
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

export function requestCategories(signal?: AbortSignal) {
  return get('/categories', { responseSchema: categoryListSchema, signal })
}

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

export function requestHashtags(search: string, signal?: AbortSignal) {
  return get('/hashtags', {
    params: parseRequest(hashtagListQuerySchema, { search }),
    responseSchema: hashtagListSchema,
    signal,
  })
}

export function requestMyPosts(cursor?: string, signal?: AbortSignal) {
  return get('/me/posts', {
    params: parseRequest(authorPostListQuerySchema, { cursor }),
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
  filters: PostFilters,
  cursor?: string,
  signal?: AbortSignal,
) {
  return get('/posts', {
    params: parseRequest(postListQuerySchema, { ...filters, cursor }),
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
