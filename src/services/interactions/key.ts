import type { BoostTarget } from './request'

export const interactionQueryKeys = {
  all: ['interactions'] as const,
  boosts: (target: BoostTarget, cursor: null | string) => ['interactions', 'boosts', target, cursor] as const,
  comments: (postId: string) =>
    [...interactionQueryKeys.all, 'comments', postId] as const,
  like: (userId: string, postId: string) =>
    [...interactionQueryKeys.all, 'like', userId, postId] as const,
  replies: (postId: string, viewer: string, root: string) => [...interactionQueryKeys.comments(postId), viewer, 'replies', root] as const,
  threads: (postId: string, viewer: string) => [...interactionQueryKeys.comments(postId), viewer, 'threads'] as const,
  viewerBoost: (postId: string, viewer: string) => ['interactions', 'viewerBoost', postId, viewer] as const,
}

export const interactionMutationKeys = {
  createComment: (postId: string) =>
    [...interactionQueryKeys.all, 'comment-create', postId] as const,
  deleteComment: (postId: string) =>
    [...interactionQueryKeys.all, 'comment-delete', postId] as const,
  like: (postId: string) =>
    [...interactionQueryKeys.all, 'like-toggle', postId] as const,
}
