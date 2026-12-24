import { Component, lazy, Suspense, useState } from 'react'

import { COVER_SRC } from '../constants'

const GlassRecord = lazy(async () => {
  if (supportsWebGL()) return import('./glass-record')
  return { default: RecordFallback }
})

interface RecordButtonProps {
  onToggle: () => void
  playing: boolean
}

class RecordBoundary extends Component<{ playing: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  handleContextLost = () => {
    this.setState({ failed: true })
  }

  render() {
    const { playing } = this.props
    const fallback = <RecordFallback playing={playing} />
    if (this.state.failed) return fallback

    return (
      <Suspense fallback={fallback}>
        <GlassRecord onContextLost={this.handleContextLost} playing={playing} />
      </Suspense>
    )
  }
}

export function RecordButton({ onToggle, playing }: RecordButtonProps) {
  return (
    <button
      aria-label={playing ? 'Pause record' : 'Play record'}
      className="relative aspect-square w-[clamp(10rem,50vw,12rem)] max-w-full cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:w-[clamp(15rem,23vw,18rem)]"
      onClick={onToggle}
      type="button"
    >
      <span className="pointer-events-none absolute inset-0">
        <RecordBoundary playing={playing} />
      </span>
    </button>
  )
}

function RecordFallback({ playing }: { playing: boolean }) {
  const [failed, setFailed] = useState(false)

  return (
    <span className="bg-record relative grid size-full place-items-center rounded-full bg-ink/20 dark:bg-white/10">
      <span className="relative grid size-[63.44%] place-items-center overflow-hidden rounded-full bg-linear-140 from-stone-50 via-stone-300 via-78% to-stone-200 shadow-[0_-1px_1px_2px_#0005,0_1px_1px_2px_#fff7]">
        {COVER_SRC && !failed && (
          <img
            alt=""
            className="absolute inset-0 size-full rounded-full object-cover data-paused:paused motion-safe:animate-[spin_14s_linear_infinite] motion-safe:transition-[rotate] motion-safe:duration-500 motion-safe:ease-out motion-safe:data-paused:rotate-[6.4deg]"
            data-paused={!playing || undefined}
            onError={() => setFailed(true)}
            src={COVER_SRC}
          />
        )}
        <span className="relative size-[6.36%] rounded-full bg-ink shadow-[0_-1px_1px_#0008,0_1px_1px_#fff]" />
      </span>
    </span>
  )
}

// Match Fiber's context options before importing Three.js. Some browsers expose
// WebGL2RenderingContext even when their graphics policy blocks getContext().
function supportsWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  }
  catch {
    return false
  }
}
