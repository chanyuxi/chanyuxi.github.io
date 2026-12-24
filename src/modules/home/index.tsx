import { useState } from 'react'

import { Lyrics } from './components/lyrics'
import { RecordButton } from './components/record-button'
import { SiteLikeButton } from './components/site-like-button'
import { currentIndex, lyrics } from './constants'

export default function Home() {
  const [playing, setPlaying] = useState(true)

  return (
    <section className="py-6 md:py-16">
      <div className="base-container grid grid-cols-1 items-center gap-y-4 md:min-h-100 md:grid-cols-[1.1fr_0.9fr]">
        <div className="flex min-w-0 flex-col items-center gap-4 md:order-2 md:gap-5">
          <RecordButton onToggle={() => setPlaying(value => !value)} playing={playing} />
          <SiteLikeButton />
        </div>
        <Lyrics currentIndex={currentIndex} lyrics={lyrics} />
      </div>
    </section>
  )
}
