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
        '@shared': '/shared',
      },
    },
    server: {
      port: 3987,
    },
  }
})
