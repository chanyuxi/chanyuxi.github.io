import type { Root } from 'hast'

import { visit } from 'unist-util-visit'

const elementClasses: Record<string, string[]> = {
  h1: [
    'mb-12',
    'text-4xl',
    'font-normal',
    'tracking-display',
    'sm:text-5xl',
  ],
  h2: [
    'mt-12',
    'border-b',
    'border-hairline',
    'pb-4',
    'text-xl',
    'font-medium',
    'tracking-tight',
    'first:mt-0',
    'sm:text-2xl',
    'dark:border-white/10',
  ],
  h3: [
    'mt-7',
    'text-xs',
    'font-medium',
    'tracking-label',
    'text-muted-soft',
    'uppercase',
    'dark:text-stone-500',
  ],
  li: ['leading-7', 'text-muted-foreground'],
  p: ['mt-4', 'leading-7', 'text-muted-foreground'],
  ul: ['mt-4', 'space-y-2'],
}

/** Changelog presentation: release-entry rhythm. */
function rehypeChangelog() {
  return (tree: Root) => {
    visit(tree, 'element', (element) => {
      const classes = elementClasses[element.tagName]

      if (classes) {
        element.properties.className = classes
      }
    })
  }
}

export const changelogPresentation = {
  rehypePlugins: [rehypeChangelog],
  remarkPlugins: [],
}
