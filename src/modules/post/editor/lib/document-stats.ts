import type { Nodes } from 'mdast'

import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'

const parser = unified().use(remarkParse).use(remarkGfm)
const wordSegmenter = new Intl.Segmenter('en', { granularity: 'word' })
const characterSegmenter = new Intl.Segmenter('en', { granularity: 'grapheme' })
const blockContainers = new Set(['blockquote', 'list', 'listItem', 'root', 'table', 'tableRow'])

export function getDocumentStats(contentMd: string) {
  const tree = parser.parse(contentMd)
  const definitions = new Set<string>()
  let images = 0

  function collectDefinitions(node: Nodes) {
    if (node.type === 'definition') definitions.add(node.identifier)

    if ('children' in node) node.children.forEach(collectDefinitions)
  }

  collectDefinitions(tree)

  function textOf(node: Nodes): string {
    if (node.type === 'image') {
      images += 1

      return ''
    }

    if (node.type === 'imageReference') {
      if (definitions.has(node.identifier)) images += 1

      return ''
    }

    if (node.type === 'text' || node.type === 'inlineCode' || node.type === 'code') {
      return node.value
    }

    if ('children' in node) {
      return node.children.map(textOf).join(blockContainers.has(node.type) ? '\n' : '')
    }

    return node.type === 'break' ? '\n' : ''
  }

  const text = textOf(tree)
  let words = 0
  let characters = 0

  for (const segment of wordSegmenter.segment(text)) {
    if (segment.isWordLike) words += 1
  }

  for (const segment of characterSegmenter.segment(text)) {
    if (!/^\s+$/u.test(segment.segment)) characters += 1
  }

  return { characters, images, readingMinutes: Math.ceil(words / 200), words }
}
