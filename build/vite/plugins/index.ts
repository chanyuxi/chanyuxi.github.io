import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { cn as cnCompiler } from 'cn/vite'
import Icons from 'unplugin-icons/vite'

import { poetryFont } from '../fonts'

import { markdownMatterPlugin } from './markdown-matter'

export function createPlugins() {
  return [
    poetryFont(),
    cnCompiler({
      content: ['src/**/*.{ts,tsx}'],
      out: 'src/libs/cn-tables.ts',
    }),
    markdownMatterPlugin(),
    Icons({
      compiler: 'jsx',
      jsx: 'react',
    }),
    react(),
    tailwindcss(),
  ]
}
