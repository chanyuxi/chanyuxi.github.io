import type { BuildOptions } from 'vite'

export function createBuildOptions(isDevelopment: boolean): BuildOptions {
  return {
    minify: !isDevelopment,
    rollupOptions: {
      output: {
        manualChunks: {
          'data-vendor': ['@tanstack/react-query', 'axios', 'zod'],
          'react-vendor': ['react', 'react-dom', 'react-router'],
          'ui-vendor': ['class-variance-authority', 'cn/engine'],
        },
      },
    },
    sourcemap: isDevelopment,
  }
}
