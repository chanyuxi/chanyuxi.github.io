export const interactionQueryKeys = {
  all: ['interactions'] as const,
  comments: (postId: string) =>
    [...interactionQueryKeys.all, 'comments', postId] as const,
  like: (userId: string, postId: string) =>
    [...interactionQueryKeys.all, 'like', userId, postId] as const,
}

export const interactionMutationKeys = {
  createComment: (postId: string) =>
    [...interactionQueryKeys.all, 'comment-create', postId] as const,
  deleteComment: (postId: string) =>
    [...interactionQueryKeys.all, 'comment-delete', postId] as const,
  like: (postId: string) =>
    [...interactionQueryKeys.all, 'like-toggle', postId] as const,
}
