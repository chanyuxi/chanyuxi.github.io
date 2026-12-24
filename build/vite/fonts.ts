import { globSync } from 'node:fs'

import fontSplit from 'vite-plugin-font-split'

const outputDir = 'src/modules/poetries/assets/fonts'

export function poetryFont() {
  return fontSplit({
    rules: [{
      charsPath: globSync('src/modules/poetries/{constants.ts,assets/mds/**/*.md}'),
      exclude: /\p{ASCII}/u,
      fontFamily: 'Ma Shan Zheng',
      fontPath: 'scripts/assets/MaShanZheng-Regular.ttf',
      formats: ['woff2'],
      outputDir,
      stylePath: `${outputDir}/MaShanZheng.generated.css`,
    }],
  })
}
