import type { CompiledMarkdownNode } from '@chanyuxi/blog-contracts/markdown'
import type { ReactNode } from 'react'

import { createElement } from 'react'
import { useTranslation } from 'react-i18next'

export type { CompiledMarkdownNode }

interface CompiledMarkdownProps {
  content: CompiledMarkdownNode[]
  scrollableTables?: boolean
}

/**
 * Only accepts content processed by the markdown-matter plugin, used
 * for rendering Markdown files.
 * @returns ReactNodes that can be rendered by React.
 */
export default function CompiledMarkdown({ content, scrollableTables = false }: CompiledMarkdownProps) {
  const { t } = useTranslation()

  return content.map((node, index) => renderNode(node, index, scrollableTables ? t('common.table') : undefined))
}

function renderNode(
  node: CompiledMarkdownNode,
  key: number | string,
  tableLabel: string | undefined,
): ReactNode {
  if (typeof node === 'string') return node

  const properties = { ...node.properties, key }

  const element = node.children.length === 0
    ? createElement(node.tag, properties)
    : createElement(
        node.tag,
        properties,
        node.children.map((child, index) => renderNode(child, index, tableLabel)),
      )

  if (tableLabel && node.tag === 'table') {
    return (
      <div
        aria-label={tableLabel}
        className="my-8 max-w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-foreground"
        key={key}
        role="region"
        tabIndex={0}
      >
        {element}
      </div>
    )
  }

  return element
}
