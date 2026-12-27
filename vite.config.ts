import { defineConfig } from 'vite'

import { createBuildOptions } from './build/vite/build.ts'
import { createPlugins } from './build/vite/plugins/index.ts'
import pkg from './package.json' with { type: 'json' }

export default defineConfig(({ mode }) => {
  const isDevelopment = mode === 'development'

  return {
    build: createBuildOptions(isDevelopment),
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
    },
    plugins: createPlugins(),
    resolve: {
      alias: {
        '@': '/src',
      },
      dedupe: ['zod'],
    },
    server: {
      port: 3987,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:3000',
        },
      },
    },
  }
})
