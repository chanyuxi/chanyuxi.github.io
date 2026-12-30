import { Hero } from './components/hero'
import { Monologue } from './components/monologue'
import NoticeBanner from './components/notice-banner'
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
      <NoticeBanner />

      <Hero
        activeSong={activeSong}
        heroRef={heroRef}
        lyricIndex={lyricIndex}
        onTogglePlaying={togglePlaying}
        playing={playing}
        shouldReduceMotion={shouldReduceMotion}
      />

      <div className="flex flex-col gap-20 pt-2 pb-20 min-[769px]:gap-32 lg:pb-28">
        <Playlist
          activeIndex={activeSongIndex}
          onSelect={handleSelectSong}
          playing={playing}
          songs={songs}
        />
        <Monologue />
      </div>
    </>
  )
}
