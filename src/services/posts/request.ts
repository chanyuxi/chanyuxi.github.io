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

const MY_POSTS = '/api/me/posts'
const PUBLIC_POSTS = '/api/posts'

export function requestCreatePost(data: CreatePostRequest) {
  return post(MY_POSTS, data, {
    requestSchema: createPostRequestSchema,
    responseSchema: postEditorSchema,
  })
}

export function requestDeletePost(id: string) {
  return del(requestPostPath(id), {
    responseSchema: deletePostResponseSchema,
  })
}

export function requestMyPosts(cursor?: string, signal?: AbortSignal) {
  return get(MY_POSTS, {
    params: parseRequest(postListQuerySchema, { cursor }),
    responseSchema: postListSchema,
    signal,
  })
}

export function requestPost(slug: string, signal?: AbortSignal) {
  const path = encodeURIComponent(parseRequest(postSlugSchema, slug))
  return get(`${PUBLIC_POSTS}/${path}`, {
    responseSchema: postDetailSchema,
    signal,
  })
}

export function requestPostEditor(id: string, signal?: AbortSignal) {
  return get(requestPostPath(id), {
    responseSchema: postEditorSchema,
    signal,
  })
}

export function requestPosts(
  cursor?: string,
  search = '',
  signal?: AbortSignal,
) {
  return get(PUBLIC_POSTS, {
    params: parseRequest(postListQuerySchema, { cursor, search }),
    responseSchema: postListSchema,
    signal,
  })
}

export function requestPublishPost(id: string, version: number) {
  return post(
    `${requestPostPath(id)}/publish`,
    { version },
    {
      requestSchema: publishPostRequestSchema,
      responseSchema: postSummarySchema,
    },
  )
}

export function requestUpdatePost(id: string, data: UpdatePostRequest) {
  return patch(requestPostPath(id), data, {
    requestSchema: updatePostRequestSchema,
    responseSchema: postEditorSchema,
  })
}

function requestPostPath(id: string) {
  return `${MY_POSTS}/${parseRequest(postIdSchema, id)}`
}
