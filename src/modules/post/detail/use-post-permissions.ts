import type { PostAuthor } from '@chanyuxi/blog-contracts/posts'

import { useAuth } from '@/contexts/auth'
import { useMe } from '@/services/me/queries'

export function usePostPermissions() {
  const { status, user } = useAuth()
  const { isAdmin, isOwner } = useMe()
  const authenticated = status === 'authenticated'

  function canManage(author: PostAuthor) {
    return authenticated && (user?.id === author.id || isAdmin || isOwner)
  }

  return { canManage, canReply: authenticated }
}
