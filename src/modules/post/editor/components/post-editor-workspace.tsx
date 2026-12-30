import type { EditorView } from '@codemirror/view'

import { Tabs } from '@base-ui/react/tabs'
import { lazy, Suspense, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

import { runMarkdownCommand } from '../lib/markdown-commands'

import { EditorToolbar } from './editor-toolbar'
import { MarkdownEditor } from './markdown-editor'

const MarkdownPreview = lazy(async () => {
  const module = await import('./markdown-preview')

  return { default: module.MarkdownPreview }
})

type EditorMode = 'preview' | 'write'

const tabClass = 'inline-flex min-h-11 cursor-pointer items-center border-b-2 border-transparent px-1 text-sm text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-muted-foreground data-active:border-primary data-active:font-medium data-active:text-primary'

interface PostEditorWorkspaceProps {
  onChange: (value: string) => void
  onOpenSave: () => void
  value: string
}

export function PostEditorWorkspace({
  onChange,
  onOpenSave,
  value,
}: PostEditorWorkspaceProps) {
  const { t } = useTranslation()
  const [editorView, setEditorView] = useState<EditorView | null>(null)
  const [mode, setMode] = useState<EditorMode>('write')
  const [previewOpened, setPreviewOpened] = useState(false)

  useEffect(() => {
    if (mode !== 'write' || !editorView) return

    // CodeMirror measures lazily; ask for a fresh pass whenever the editor
    // becomes visible again after being hidden behind the preview tab.
    const frame = window.requestAnimationFrame(() => {
      editorView.requestMeasure()
    })

    return () => window.cancelAnimationFrame(frame)
  }, [editorView, mode])

  return (
    <section aria-label={t('editor.content')}>
      <Tabs.Root
        onValueChange={(nextMode) => {
          if (nextMode !== 'write' && nextMode !== 'preview') return

          setMode(nextMode)

          if (nextMode === 'preview') setPreviewOpened(true)
        }}
        value={mode}
      >
        <div className="sticky top-18 z-1 flex flex-wrap items-center gap-x-5 bg-background">
          <Tabs.List
            activateOnFocus
            aria-label={t('editor.viewMode')}
            className="flex shrink-0 items-center gap-4"
          >
            <Tabs.Tab
              className={tabClass}
              value="write"
            >
              {t('editor.write')}
            </Tabs.Tab>
            <Tabs.Tab
              className={tabClass}
              value="preview"
            >
              {t('editor.preview')}
            </Tabs.Tab>
          </Tabs.List>

          {mode === 'write' && (
            <EditorToolbar
              disabled={!editorView}
              onCommand={(command) => {
                if (editorView) runMarkdownCommand(editorView, command, t)
              }}
            />
          )}

          <Button
            aria-haspopup="dialog"
            className="ml-auto"
            onClick={onOpenSave}
            size="sm"
          >
            {t('editor.openSave')}
          </Button>
        </div>

        <Tabs.Panel
          className="min-w-0 focus-visible:outline-2 focus-visible:outline-muted-foreground"
          keepMounted
          value="write"
        >
          <MarkdownEditor
            onChange={onChange}
            onReady={setEditorView}
            value={value}
          />
        </Tabs.Panel>

        <Tabs.Panel
          className="min-h-96 max-w-[70ch] min-w-0 py-6 focus-visible:outline-2 focus-visible:outline-muted-foreground sm:py-8"
          keepMounted
          value="preview"
        >
          {previewOpened && (
            <Suspense fallback={<PreviewLoading />}>
              <MarkdownPreview
                active={mode === 'preview'}
                contentMd={value}
              />
            </Suspense>
          )}
        </Tabs.Panel>
      </Tabs.Root>
    </section>
  )
}

function PreviewLoading() {
  return (
    <div
      aria-hidden="true"
      className="space-y-4"
    >
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-11/12" />
      <Skeleton className="h-4 w-4/5" />
    </div>
  )
}
