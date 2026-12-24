import { useState } from 'react'

import { Lyrics } from './components/lyrics'
// import { Monologue } from './components/monologue'
import { RecordButton } from './components/record-button'
import { SiteLikeButton } from './components/site-like-button'
import { currentIndex, lyrics } from './constants'

export default function Home() {
  const [playing, setPlaying] = useState(true)

  return (
    <section className="py-20">
      <div className="base-container grid grid-cols-1 items-center gap-y-8 md:min-h-100 md:grid-cols-[1.1fr_0.9fr]">
        <div className="flex min-w-0 flex-col items-center gap-5 md:order-2">
          <RecordButton onToggle={() => setPlaying(value => !value)} playing={playing} />
          <SiteLikeButton />
        </div>
        <Lyrics currentIndex={currentIndex} lyrics={lyrics} />
      </div>

      {/* <div className="base-container mt-36">
        <Monologue />
      </div> */}
    </section>
  )
}
