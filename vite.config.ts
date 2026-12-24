import { defineConfig } from 'vite'

import { createBuildOptions } from './build/vite/build'
import { createPlugins } from './build/vite/plugins'
import { version } from './package.json'

export default defineConfig(({ mode }) => {
  const isDevelopment = mode === 'development'

  return {
    build: createBuildOptions(isDevelopment),
    define: {
      __APP_VERSION__: JSON.stringify(version),
    },
    esbuild: {
      drop: isDevelopment ? [] : ['console'],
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
