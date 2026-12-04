import type { CompiledMarkdownNode } from '@shared/markdown/compile'
import type { ReactNode } from 'react'

import { createElement } from 'react'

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
  return content.map((node, index) => renderNode(node, index, scrollableTables))
}

function renderNode(
  node: CompiledMarkdownNode,
  key: number | string,
  scrollableTables: boolean,
): ReactNode {
  if (typeof node === 'string') return node

  const properties = { ...node.properties, key }

  const element = node.children.length === 0
    ? createElement(node.tag, properties)
    : createElement(
        node.tag,
        properties,
        node.children.map((child, index) => renderNode(child, index, scrollableTables)),
      )

  if (scrollableTables && node.tag === 'table') {
    return (
      <div
        aria-label="Scrollable table"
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
