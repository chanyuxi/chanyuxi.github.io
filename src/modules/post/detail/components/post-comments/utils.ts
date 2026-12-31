import { ApiErrorCode } from '@chanyuxi/blog-contracts/api'

import { ApiError } from '@/api'

export function resolveCommentError(error: unknown) {
  if (
    error instanceof ApiError
    && error.code === ApiErrorCode.InvalidRequest
    && error.meta.fields?.some(field => field.path === 'replyToId')
  ) {
    return 'comments.parentMissing'
  }

  return 'comments.createFailed'
}
