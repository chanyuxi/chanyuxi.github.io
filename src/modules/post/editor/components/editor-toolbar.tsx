import type { MarkdownCommand } from '../lib/markdown-commands'

import Bold from '~icons/lucide/bold'
import Code2 from '~icons/lucide/code-2'
import Heading2 from '~icons/lucide/heading-2'
import ImageIcon from '~icons/lucide/image'
import Italic from '~icons/lucide/italic'
import Link2 from '~icons/lucide/link-2'
import List from '~icons/lucide/list'
import ListOrdered from '~icons/lucide/list-ordered'
import Quote from '~icons/lucide/quote'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'

interface EditorToolbarProps {
  disabled?: boolean
  onCommand: (command: MarkdownCommand) => void
}

export function EditorToolbar({ disabled, onCommand }: EditorToolbarProps) {
  const { t } = useTranslation()
  const tools = [
    { command: 'bold', icon: Bold, label: t('format.bold') },
    { command: 'italic', icon: Italic, label: t('format.italic') },
    { command: 'heading', icon: Heading2, label: t('format.heading') },
    { command: 'quote', icon: Quote, label: t('format.quote') },
    { command: 'bullet-list', icon: List, label: t('format.bulletList') },
    { command: 'ordered-list', icon: ListOrdered, label: t('format.numberedList') },
    { command: 'code', icon: Code2, label: t('format.code') },
    { command: 'link', icon: Link2, label: t('format.link') },
    { command: 'image', icon: ImageIcon, label: t('format.image') },
  ] as const satisfies Array<{
    command: MarkdownCommand
    icon: typeof Bold
    label: string
  }>

  return (
    <div
      aria-label={t('editor.formatting')}
      className="order-last flex basis-full flex-wrap items-center gap-0.5 pb-1 sm:order-0 sm:basis-auto sm:pb-0 sm:pl-4"
      role="group"
    >
      {tools.map(({ command, icon: Icon, label }) => (
        <Button
          aria-label={label}
          disabled={disabled}
          key={command}
          onClick={() => onCommand(command)}
          shape="compact"
          size="icon-sm"
          title={label}
          type="button"
          variant="ghost"
        >
          <Icon
            aria-hidden="true"
            className="size-4"
          />
        </Button>
      ))}
    </div>
  )
}
