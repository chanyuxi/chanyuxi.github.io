import type { BoostTarget } from '@/services/interactions/request'
import type { Boost, BoostPreview } from '@chanyuxi/blog-contracts/interactions'

import { ApiErrorCode } from '@chanyuxi/blog-contracts/api'
import { COMMENT_BOOST_PREVIEW_SIZE, MAX_BOOSTS_PER_TARGET, POST_BOOST_PREVIEW_SIZE } from '@chanyuxi/blog-contracts/interactions'
import X from '~icons/lucide/x'
import Zap from '~icons/lucide/zap'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ApiError } from '@/api'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useAuth } from '@/contexts/auth'
import { useBoosts } from '@/services/interactions/boosts'
import { useMe } from '@/services/me/queries'

import { getAuthorName } from '../../../utils'
import { PostSignInLink } from '../post-sign-in-link'

import { BoostComposer } from './composer'

interface BoostsProps extends BoostTarget {
  preview: BoostPreview
  viewerBoost?: Boost | null
}

export function Boosts(props: BoostsProps) {
  const { user } = useAuth()

  return (
    <BoostControls
      key={user?.id ?? 'anonymous'}
      {...props}
    />
  )
}

function BoostControls({ preview, viewerBoost, ...target }: BoostsProps) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const { isAdmin, isOwner } = useMe()
  const {
    busy, error, full, hasMore, loading, mine, more, own, rows, write,
  } = useBoosts(target, preview, viewerBoost)
  const [open, setOpen] = useState(false)
  const [removing, setRemoving] = useState<Boost | null>(null)
  const [expanded, setExpanded] = useState(false)
  const limit = target.commentId ? COMMENT_BOOST_PREVIEW_SIZE : POST_BOOST_PREVIEW_SIZE
  const visible = expanded ? rows : rows.slice(0, limit)
  const withdrawing = !!removing && removing.author.id === user?.id
  const label = mine ? t('boosts.edit') : t('boosts.action')
  const countLabel = t('boosts.count', { count: preview.boostCount })
  const ownFailed = user && !target.commentId && own.isError && !mine

  function confirmRemoval(item: Boost) {
    setOpen(false)
    write.reset()
    setRemoving(item)
  }

  function loadMore() {
    if (expanded || rows.length <= limit) void more.fetchNextPage()
    setExpanded(true)
  }

  const trigger = (
    <>
      <Zap
        aria-hidden="true"
        className={mine ? 'size-3.5 fill-current' : 'size-3.5'}
      />
      {target.commentId && (
        <>
          {label}
          <span className="tabular-nums">{preview.boostCount}</span>
        </>
      )}
    </>
  )

  return (
    <>
      {ownFailed
        ? (
            <Button
              loading={own.isFetching}
              onClick={() => own.refetch()}
              size="sm"
              variant="ghost"
            >
              {t('common.retry')}
            </Button>
          )
        : full
          ? (
              <span
                className="text-xs text-muted-foreground"
                role="status"
              >
                {t('boosts.full', { count: MAX_BOOSTS_PER_TARGET })}
              </span>
            )
          : !user && !loading
              ? (
                  <Button
                    aria-label={`${t('boosts.signIn')}, ${countLabel}`}
                    render={<PostSignInLink />}
                    shape="full"
                    size={target.commentId ? 'sm' : 'icon-sm'}
                    title={t('boosts.signIn')}
                    variant="muted"
                  >
                    {trigger}
                  </Button>
                )
              : (
                  <Popover
                    onOpenChange={(next) => {
                      if (busy) return

                      if (next) write.reset()
                      setOpen(next)
                    }}
                    open={open}
                  >
                    <PopoverTrigger
                      aria-label={`${label}, ${countLabel}`}
                      disabled={loading || busy}
                      render={(
                        <Button
                          shape="full"
                          size={target.commentId ? 'sm' : 'icon-sm'}
                          variant={mine && target.commentId ? 'secondary' : 'muted'}
                        />
                      )}
                      title={label}
                    >
                      {trigger}
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      className="max-h-(--available-height) w-[min(22rem,calc(100vw-2rem))] overflow-y-auto p-4"
                      sideOffset={8}
                    >
                      <BoostComposer
                        busy={busy}
                        error={error}
                        mine={mine}
                        onSave={body => write.mutate({ body, type: 'save' }, { onSuccess: () => setOpen(false) })}
                        onWithdraw={() => { if (mine) confirmRemoval(mine) }}
                      />
                    </PopoverContent>
                  </Popover>
                )}
      {(visible.length > 0 || hasMore) && (
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2">
          {visible.map((item) => {
            const name = getAuthorName(item.author, t('posts.member'))
            const ownBoost = item.author.id === user?.id

            return (
              <span
                className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-secondary py-1 pr-3 pl-1 text-xs text-secondary-foreground shadow-md shadow-black/15 dark:shadow-black/70"
                key={item.id}
                title={name}
              >
                <Avatar
                  aria-hidden="true"
                  size="sm"
                >
                  {item.author.avatarUrl && (
                    <AvatarImage
                      alt=""
                      src={item.author.avatarUrl}
                    />
                  )}
                  <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className="sr-only">
                  {name}
                  :
                  {' '}
                </span>
                <span className="wrap-anywhere">{item.body}</span>
                {!ownBoost && (isAdmin || isOwner) && (
                  <Button
                    aria-label={t('boosts.remove', { name })}
                    disabled={busy}
                    onClick={() => confirmRemoval(item)}
                    shape="full"
                    size="icon-xs"
                    variant="muted"
                  >
                    <X aria-hidden="true" />
                  </Button>
                )}
              </span>
            )
          })}
          {(hasMore || visible.length < rows.length) && (
            <Button
              loading={more.isFetching}
              onClick={loadMore}
              size="sm"
              variant="ghost"
            >
              {more.isError ? t('common.retry') : t('boosts.more')}
            </Button>
          )}
        </div>
      )}
      {removing && (
        <Dialog
          onOpenChange={(next) => { if (!next && !busy) setRemoving(null) }}
          open
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{withdrawing ? t('boosts.withdrawTitle') : t('boosts.deleteTitle')}</DialogTitle>
              <DialogDescription>{t('boosts.deleteHint')}</DialogDescription>
              <p className="wrap-anywhere">{removing.body}</p>
              {error && <p role="alert">{t(error instanceof ApiError && error.code === ApiErrorCode.RateLimited ? 'boosts.rateLimit' : 'common.requestFailed')}</p>}
            </DialogHeader>
            <DialogFooter>
              <Button
                disabled={busy}
                onClick={() => setRemoving(null)}
                variant="outline"
              >
                {t('common.cancel')}
              </Button>
              <Button
                loading={busy}
                onClick={() => write.mutate({ id: removing.id, type: withdrawing ? 'withdraw' : 'delete' }, { onSuccess: () => setRemoving(null) })}
                variant="destructive"
              >
                {withdrawing ? t('boosts.withdraw') : t('comments.delete')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
