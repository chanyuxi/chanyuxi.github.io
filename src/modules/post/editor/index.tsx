import { ApiErrorCode } from '@chanyuxi/blog-contracts/api'
import { MAX_POST_TITLE_LENGTH } from '@chanyuxi/blog-contracts/posts'
import ArrowLeft from '~icons/lucide/arrow-left'
import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { ApiError } from '@/api'
import { ErrorMessage } from '@/components/common/error-message'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import { useMinBreakpoint } from '@/hooks/use-breakpoint'

import { DeletePostDialog } from './components/delete-post-dialog'
import { LeaveWithoutSavingDialog } from './components/leave-without-saving-dialog'
import { PostDetailsPopover } from './components/post-details-popover'
import { PostEditorWorkspace } from './components/post-editor-workspace'
import { PublishPostDialog } from './components/publish-post-dialog'
import { usePostEditorController } from './controller'

const editorFrame = 'min-h-page pt-8 pb-12 sm:pt-10 lg:pt-12'
const editorColumns = 'grid min-w-0 gap-10 lg:grid-cols-[minmax(0,48rem)_minmax(15rem,1fr)]'
const EditorStats = lazy(async () => {
  const module = await import('./components/editor-stats')

  return { default: module.EditorStats }
})

export default function PostEditorPage() {
  const { t } = useTranslation()
  const controller = usePostEditorController()
  const showStats = useMinBreakpoint('lg')

  const {
    authStatus,
    blocker,
    deleteOpen,
    detailsOpen,
    dirty,
    draft,
    errorMessage,
    handleDelete,
    handlePublish,
    handleSaveDraft,
    hasConflict,
    id,
    isDeleting,
    isHydrating,
    isNew,
    isPublishing,
    isSaving,
    loadLatest,
    postQuery,
    publishOpen,
    setDeleteOpen,
    setDetailsOpen,
    setPublishOpen,
    status,
    updateDraft,
    updateTitle,
  } = controller

  const categoryProps = {
    categories: controller.categories,
    categoryId: draft.categoryId,
    onCategoryChange: (categoryId: null | string) => updateDraft({ categoryId }),
    savedCategory: postQuery.data?.category,
  }

  if (authStatus === 'loading' || (id && (postQuery.isPending || isHydrating))) {
    return <EditorLoading />
  }

  if (id && postQuery.isError && !postQuery.data) {
    const isUnavailable = postQuery.error instanceof ApiError
      && (postQuery.error.code === ApiErrorCode.Forbidden
        || postQuery.error.code === ApiErrorCode.NotFound
        || postQuery.error.code === ApiErrorCode.InvalidRequest)

    return (
      <section className={editorFrame}>
        <div className="base-container">
          <div className={editorColumns}>
            <div className="max-w-3xl min-w-0">
              <MyPostsLink />
              <h1 className="mt-4 font-serif text-3xl leading-tight tracking-section text-ink sm:text-4xl dark:text-stone-50">
                {isUnavailable ? t('editor.unavailable') : t('posts.loadFailed')}
              </h1>
              <p className="mt-3 text-foreground">
                {isUnavailable
                  ? t('editor.unavailableHint')
                  : t('common.connection')}
              </p>
              {!isUnavailable && (
                <Button
                  className="mt-5"
                  onClick={() => postQuery.refetch()}
                  variant="outline"
                >
                  {t('common.retry')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className={editorFrame}>
        <div className="base-container">
          <div className={editorColumns}>
            <div className="max-w-3xl min-w-0">
              <header>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <MyPostsLink />
                  <div className="ml-auto flex items-center gap-2">
                    <p
                      className="text-sm text-foreground/80"
                      role="status"
                    >
                      {dirty ? t('editor.unsaved') : status === 'published' ? t('posts.published') : t('posts.draft')}
                    </p>
                    <PostDetailsPopover
                      {...categoryProps}
                      description={draft.description}
                      hashtags={draft.hashtags}
                      id={id}
                      isNew={isNew}
                      onDescriptionChange={value => updateDraft({ description: value })}
                      onHashtagsChange={hashtags => updateDraft({ hashtags })}
                      onOpenChange={setDetailsOpen}
                      onRequestDelete={() => {
                        setDetailsOpen(false)
                        setDeleteOpen(true)
                      }}
                      open={detailsOpen}
                      status={status}
                    />
                  </div>
                </div>

                <Textarea
                  aria-label={t('editor.title')}
                  autoComplete="off"
                  className="mt-5"
                  maxLength={MAX_POST_TITLE_LENGTH}
                  onChange={event => updateTitle(event.target.value.replace(/[\r\n]+/g, ' '))}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.nativeEvent.isComposing) event.preventDefault()
                  }}
                  placeholder={t('editor.untitled')}
                  rows={1}
                  value={draft.title}
                  variant="title"
                />
              </header>

              {errorMessage && (
                <Alert className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <span><ErrorMessage message={errorMessage} /></span>
                  {hasConflict && (
                    <Button
                      onClick={() => loadLatest()}
                      size="sm"
                      variant="outline"
                    >
                      {t('editor.reload')}
                    </Button>
                  )}
                </Alert>
              )}

              <div className="mt-4 min-w-0 sm:mt-5">
                <PostEditorWorkspace
                  onChange={contentMd => updateDraft({ contentMd })}
                  onOpenSave={() => setPublishOpen(true)}
                  value={draft.contentMd}
                />
              </div>
            </div>
            {showStats && (
              <Suspense fallback={<Skeleton className="sticky top-24 h-76 self-start rounded-none" />}>
                <EditorStats
                  className="sticky top-24 self-start"
                  contentMd={draft.contentMd}
                />
              </Suspense>
            )}
          </div>
        </div>
      </section>

      <DeletePostDialog
        isDeleting={isDeleting}
        onDelete={() => handleDelete()}
        onOpenChange={setDeleteOpen}
        open={deleteOpen}
      />

      <PublishPostDialog
        {...categoryProps}
        isPublishing={isPublishing}
        isSaving={isSaving}
        onOpenChange={setPublishOpen}
        onPublish={() => handlePublish()}
        onSave={() => handleSaveDraft()}
        open={publishOpen}
        status={status}
      />

      <LeaveWithoutSavingDialog blocker={blocker} />
    </>
  )
}

function EditorLoading() {
  const { t } = useTranslation()

  return (
    <section className={editorFrame}>
      <div className="base-container">
        <div
          aria-hidden="true"
          className={editorColumns}
        >
          <div className="max-w-3xl min-w-0">
            <div className="flex h-10 items-center justify-between">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-8 w-36" />
            </div>
            <Skeleton className="mt-5 h-10 w-2/3 sm:h-14" />
            <div className="mt-4 py-3 sm:mt-5">
              <Skeleton className="h-5 w-32" />
            </div>
            <div className="mt-5 space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
          <Skeleton className="hidden h-76 self-start rounded-none lg:block" />
        </div>
        <p
          className="sr-only"
          role="status"
        >
          {t('editor.loading')}
        </p>
      </div>
    </section>
  )
}

function MyPostsLink() {
  const { t } = useTranslation()

  return (
    <Link
      className="inline-flex min-h-10 items-center gap-2 text-sm whitespace-nowrap text-foreground/80 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-muted-foreground"
      to="/post/mine"
    >
      <ArrowLeft
        aria-hidden="true"
        className="size-4"
      />
      {t('posts.mine')}
    </Link>
  )
}
