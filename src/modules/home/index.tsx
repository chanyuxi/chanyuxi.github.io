import { Hero } from './components/hero'
import { Playlist } from './components/playlist'
import { songs } from './config'
import { useHome } from './hooks/use-home'

export default function Home() {
  const {
    activeSong,
    activeSongIndex,
    handleSelectSong,
    heroRef,
    lyricIndex,
    playing,
    shouldReduceMotion,
    togglePlaying,
  } = useHome()

  return (
    <>
      <Hero
        activeSong={activeSong}
        heroRef={heroRef}
        lyricIndex={lyricIndex}
        onTogglePlaying={togglePlaying}
        playing={playing}
        shouldReduceMotion={shouldReduceMotion}
      />
      <Playlist
        activeIndex={activeSongIndex}
        onSelect={handleSelectSong}
        playing={playing}
        songs={songs}
      />
    </>
  )
}
