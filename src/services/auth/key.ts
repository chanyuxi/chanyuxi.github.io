export const authQueryKeys = {
  all: ['me'] as const,
  me: (userId: string) => [...authQueryKeys.all, userId] as const,
}
