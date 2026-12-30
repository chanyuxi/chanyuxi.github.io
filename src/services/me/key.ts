export const meQueryKeys = {
  all: ['me'] as const,
  me: (userId: string) => [...meQueryKeys.all, userId] as const,
}
