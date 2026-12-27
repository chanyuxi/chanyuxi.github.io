import type { Extension } from '@codemirror/state'

import { MAX_POST_CONTENT_LENGTH } from '@chanyuxi/blog-contracts/posts'
import { markdown } from '@codemirror/lang-markdown'
import { Annotation, Compartment, EditorState, Prec } from '@codemirror/state'
import { oneDark } from '@codemirror/theme-one-dark'
import { EditorView, placeholder } from '@codemirror/view'
import { basicSetup } from 'codemirror'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { useTheme } from '@/contexts/theme'

const ExternalChange = Annotation.define<boolean>()

interface MarkdownEditorProps {
  onChange: (value: string) => void
  onReady?: (view: EditorView | null) => void
  value: string
}

export function MarkdownEditor({ onChange, onReady, value }: MarkdownEditorProps) {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const containerRef = useRef<HTMLDivElement | null>(null)
  const viewRef = useRef<EditorView | null>(null)
  const onChangeRef = useRef(onChange)
  const onReadyRef = useRef(onReady)
  const initialThemeRef = useRef(isDark)
  const initialValueRef = useRef(value)
  const languageCompartment = useRef(new Compartment()).current
  const themeCompartment = useRef(new Compartment()).current

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    onReadyRef.current = onReady
  }, [onReady])

  useEffect(() => {
    if (!containerRef.current) return

    const view = new EditorView({
      parent: containerRef.current,
      state: EditorState.create({
        doc: initialValueRef.current,
        extensions: [
          basicSetup,
          markdown(),
          EditorView.lineWrapping,
          // Mirrors the server-side content cap: typing stops at the limit
          // instead of a save failing with a generic validation error.
          EditorState.changeFilter.of(transaction =>
            transaction.newDoc.length <= MAX_POST_CONTENT_LENGTH,
          ),
          languageCompartment.of([]),
          themeCompartment.of(editorTheme(initialThemeRef.current)),
          EditorView.updateListener.of((update) => {
            if (
              update.docChanged
              && !update.transactions.some(transaction =>
                transaction.annotation(ExternalChange),
              )
            ) {
              onChangeRef.current(update.state.doc.toString())
            }
          }),
        ],
      }),
    })

    viewRef.current = view
    onReadyRef.current?.(view)

    return () => {
      onReadyRef.current?.(null)
      view.destroy()
      viewRef.current = null
    }
  }, [languageCompartment, themeCompartment])

  useEffect(() => {
    viewRef.current?.dispatch({
      effects: languageCompartment.reconfigure([
        EditorView.contentAttributes.of({
          'aria-label': t('editor.markdown'),
          'spellcheck': 'false',
        }),
        placeholder(t('editor.placeholder')),
        EditorState.phrases.of(t('codemirror', { returnObjects: true })),
      ]),
    })
  }, [languageCompartment, t])

  useEffect(() => {
    const view = viewRef.current

    if (!view || view.state.doc.toString() === value) return

    view.dispatch({
      annotations: ExternalChange.of(true),
      changes: {
        from: 0,
        insert: value,
        to: view.state.doc.length,
      },
    })
  }, [value])

  useEffect(() => {
    const view = viewRef.current

    if (!view) return

    view.dispatch({
      effects: themeCompartment.reconfigure(editorTheme(isDark)),
    })
  }, [isDark, themeCompartment])

  return (
    <div
      className="min-w-0 max-sm:[&_.cm-gutters]:hidden!"
      ref={containerRef}
    />
  )
}

function editorTheme(isDark: boolean): Extension {
  const base = EditorView.theme({
    '.cm-activeLine': {
      backgroundColor: 'transparent',
    },
    '.cm-activeLineGutter': {
      backgroundColor: 'transparent',
      color: 'var(--color-foreground)',
    },
    '.cm-content': {
      caretColor: 'var(--color-foreground)',
      fontFamily: 'var(--font-mono)',
      lineHeight: '1.8',
      minHeight: '24rem',
      padding: '16px 0 32px',
    },
    '.cm-cursor, .cm-dropCursor': {
      borderLeftColor: 'var(--color-foreground)',
    },
    '.cm-gutters': {
      backgroundColor: 'transparent',
      border: 'none',
      color: 'color-mix(in srgb, var(--color-foreground) 80%, var(--color-background))',
      paddingRight: '12px',
    },
    '.cm-line': {
      padding: '0',
    },
    '.cm-placeholder': {
      color: 'color-mix(in srgb, var(--color-foreground) 80%, var(--color-background))',
    },
    '.cm-tooltip': {
      backgroundColor: 'var(--color-popover)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      color: 'var(--color-popover-foreground)',
    },
    '&': {
      backgroundColor: 'transparent',
      color: 'var(--color-foreground)',
      fontSize: '0.9375rem',
    },
    '&.cm-focused': {
      outline: 'none',
    },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
      backgroundColor: 'color-mix(in oklab, var(--color-hairline-strong) 65%, transparent)',
    },
  })

  return isDark ? [Prec.high(base), oneDark] : [base]
}
