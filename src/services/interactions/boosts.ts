import type { BoostTarget } from './request'
import type { Boost, BoostList, BoostPreview, CommentList } from '@chanyuxi/blog-contracts/interactions'
import type { InfiniteData } from '@tanstack/react-query'

import { ApiErrorCode } from '@chanyuxi/blog-contracts/api'
import { MAX_BOOSTS_PER_TARGET } from '@chanyuxi/blog-contracts/interactions'
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { ApiError } from '@/api'
import { useAuth } from '@/contexts/auth'
import { postQueryKeys } from '@/services/posts/key'

import { interactionQueryKeys } from './key'
import { patchCachedPosts } from './mutations'
import { requestBoosts, requestDeleteBoost, requestSaveBoost, requestViewerBoost, requestWithdrawBoost } from './request'

type BoostAction = { body: string, type: 'save' } | { id: string, type: 'delete' | 'withdraw' }

export function useBoosts(target: BoostTarget, preview: BoostPreview, viewerBoost?: Boost | null) {
  const { status, user } = useAuth()
  const viewer = user?.id ?? 'anonymous'
  const { commentId, postId } = target
  const client = useQueryClient()
  const viewerKey = interactionQueryKeys.viewerBoost(postId, viewer)
  const threadKey = interactionQueryKeys.threads(postId, viewer)
  const cursor = preview.boostsNextCursor
  const pagesKey = interactionQueryKeys.boosts(target, cursor)

  // Threads already include the viewer's Boost, even when it falls outside the preview.
  const own = useQuery({
    enabled: !!user && !commentId,
    meta: { skipGlobalHandler: true },
    queryFn: ({ signal }) => requestViewerBoost(postId, signal),
    queryKey: viewerKey,
    retry: false,
  })
  const mine = user ? (commentId ? viewerBoost : own.data) : null
  const more = useInfiniteQuery({
    enabled: false,
    gcTime: 0,
    getNextPageParam: (lastPage: BoostList) => lastPage.nextCursor,
    initialPageParam: cursor ?? '',
    meta: { skipGlobalHandler: true },
    queryFn: ({ pageParam, signal }) => requestBoosts(target, pageParam, signal),
    queryKey: pagesKey,
  })

  const write = useMutation({
    meta: { skipGlobalHandler: true },
    mutationFn: async (action: BoostAction) => {
      if (action.type === 'save') return requestSaveBoost(target, action.body)

      if (action.type === 'delete') await requestDeleteBoost(target, action.id)
      else await requestWithdrawBoost(target)

      return null
    },
    onError: (error) => {
      if (!(error instanceof ApiError)) return

      if (error.code === ApiErrorCode.BoostLimitReached || error.code === ApiErrorCode.NotFound) {
        void client.invalidateQueries({ queryKey: commentId ? threadKey : viewerKey })
        void client.invalidateQueries({ queryKey: postQueryKeys.detail(postId) })
      }
    },
    onSuccess: (saved, action) => {
      const id = action.type === 'save' ? saved!.id : action.id
      const added = saved && !mine
      const delta = saved ? (added ? 1 : 0) : -1
      const changeOwn = action.type !== 'delete'
      const count = (value: number) => Math.min(MAX_BOOSTS_PER_TARGET, Math.max(0, value + delta))

      function update(rows: Boost[], first = false) {
        if (saved && first && added) return [saved, ...rows.filter(item => item.id !== id)]

        return saved ? rows.map(item => item.id === id ? saved : item) : rows.filter(item => item.id !== id)
      }

      // Retain the original continuation boundary so a new head never skips an older row.
      client.setQueryData<InfiniteData<BoostList>>(pagesKey, data => data && ({
        ...data,
        pages: data.pages.map(page => ({ ...page, items: update(page.items) })),
      }))

      if (commentId) {
        client.setQueryData<InfiniteData<CommentList>>(threadKey, data => data && ({
          ...data,
          pages: data.pages.map(page => ({
            ...page,
            items: page.items.map(item => item.id !== commentId
              ? item
              : {
                  ...item,
                  boostCount: count(item.boostCount),
                  boostPreview: update(item.boostPreview, true),
                  viewerBoost: changeOwn ? saved : item.viewerBoost,
                }),
          })),
        }))
      }
      else {
        if (changeOwn) client.setQueryData(viewerKey, saved)
        patchCachedPosts(client, postId, item => ({
          boostCount: count(item.boostCount),
          ...('boostPreview' in item ? { boostPreview: update(item.boostPreview, true) } : {}),
        }))
      }
    },
  })

  return {
    busy: write.isPending,
    error: write.error,
    full: !mine && (preview.boostCount >= MAX_BOOSTS_PER_TARGET
      || (write.error instanceof ApiError && write.error.code === ApiErrorCode.BoostLimitReached)),
    hasMore: more.data ? more.hasNextPage : !!cursor,
    loading: status === 'loading' || (!!user && !commentId && own.isPending),
    mine,
    more,
    own,
    rows: [...preview.boostPreview, ...more.data?.pages.flatMap(page => page.items) ?? []],
    write,
  }
}
