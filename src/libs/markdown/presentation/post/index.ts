import rehypeHighlight from 'rehype-highlight'
import { defaultSchema } from 'rehype-sanitize'

import { poetryPresentation } from '../poetry/index.js'

/**
 * Schema for untrusted (database-backed) posts: the GitHub default plus the
 * `md-poetry` tags and attributes our remark pass generates, so raw HTML
 * cannot smuggle executable content into the renderer.
 */
const postSanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    'md-poetry': ['title', 'type'],
  },
  protocols: {
    ...defaultSchema.protocols,
    href: ['http', 'https', 'mailto'],
    src: ['http', 'https'],
  },
  tagNames: [...(defaultSchema.tagNames ?? []), 'md-poetry'],
}

export const postPresentation = {
  rehypePlugins: [rehypeHighlight, ...poetryPresentation.rehypePlugins],
  remarkPlugins: poetryPresentation.remarkPlugins,
  sanitizeSchema: postSanitizeSchema,
}
