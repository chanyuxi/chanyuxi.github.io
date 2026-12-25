import type { BuildOptions } from 'vite'

export function createBuildOptions(isDevelopment: boolean): BuildOptions {
  return {
    minify: !isDevelopment,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'data-vendor',
              test: /node_modules[\\/](?:@tanstack[\\/]react-query|axios|zod)[\\/]/,
            },
            {
              name: 'react-vendor',
              test: /node_modules[\\/](?:react|react-dom|react-router)[\\/]/,
            },
            {
              name: 'ui-vendor',
              test: /node_modules[\\/](?:class-variance-authority|cn)[\\/]/,
            },
          ],
        },
        minify: isDevelopment
          ? undefined
          : {
              compress: { dropConsole: true },
              mangle: true,
            },
      },
    },
    sourcemap: isDevelopment,
  }
}
