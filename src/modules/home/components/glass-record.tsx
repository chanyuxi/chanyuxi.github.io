import type { Mesh } from 'three'

import { Environment, Lightformer, MeshTransmissionMaterial, useTexture } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Color, DoubleSide, MathUtils, SRGBColorSpace } from 'three'

import { useTheme } from '@/contexts/theme'
import { useMediaQuery } from '@/hooks/use-breakpoint'

import { COVER_SRC } from '../constants'

interface RecordProps {
  playing: boolean
}

const SPIN_SPEED = 2 * Math.PI / 14

export default function GlassRecord({ onContextLost, playing }: { onContextLost: () => void } & RecordProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [visible, setVisible] = useState(false)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const element = canvas.current!
    let inView = false
    const update = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })

    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    element.addEventListener('webglcontextlost', onContextLost)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      element.removeEventListener('webglcontextlost', onContextLost)
    }
  }, [onContextLost])

  return (
    <Canvas
      aria-hidden="true"
      camera={{ fov: 35, position: [0, 0, 5.95] }}
      dpr={[1, 1.75]}
      frameloop={visible ? 'demand' : 'never'}
      gl={{ alpha: true, antialias: true }}
      ref={canvas}
    >
      <Cover playing={playing} reducedMotion={reducedMotion} />
      <StaticRecord />
    </Canvas>
  )
}

function Cover({ playing, reducedMotion }: { reducedMotion: boolean } & RecordProps) {
  const mesh = useRef<Mesh>(null)
  const velocity = useRef(0)
  const invalidate = useThree(state => state.invalidate)

  // Changing playback alone does not mutate a Three.js object to wake the loop.
  useEffect(() => {
    invalidate()
  }, [invalidate, playing, reducedMotion])

  useFrame((_, delta) => {
    if (reducedMotion || !COVER_SRC) {
      velocity.current = 0
      return
    }

    // The first frame after an idle period can include the entire pause.
    const dt = Math.min(delta, 0.1)
    velocity.current = MathUtils.damp(velocity.current, playing ? SPIN_SPEED : 0, 5, dt)
    if (velocity.current > 0.001 || playing) {
      mesh.current!.rotation.z -= velocity.current * dt
      invalidate()
    }
  })

  return (
    <mesh ref={mesh}>
      <circleGeometry args={[1.18, 128]} />
      {COVER_SRC ? <CoverMaterial /> : <meshStandardMaterial metalness={0.45} roughness={0.7} />}
    </mesh>
  )
}

function CoverMaterial() {
  const texture = useTexture(COVER_SRC)

  useLayoutEffect(() => {
    const { height, width } = texture.image as HTMLImageElement
    texture.colorSpace = SRGBColorSpace
    texture.center.set(0.5, 0.5)
    texture.repeat.set(Math.min(1, height / width), Math.min(1, width / height))
    texture.needsUpdate = true

    return () => {
      texture.dispose()
      useTexture.clear(COVER_SRC)
    }
  }, [texture])

  return <meshBasicMaterial map={texture} toneMapped={false} />
}

const StaticRecord = memo(function StaticRecord() {
  const { theme } = useTheme()
  const styles = getComputedStyle(document.documentElement)
  const backdrop = new Color(styles.getPropertyValue('--secondary').trim())
  if (theme === 'light') backdrop.multiplyScalar(0.4)

  return (
    <>
      <Environment frames={1} resolution={256}>
        <color args={['#686868']} attach="background" />
        {/* Feather this light's edges so its reflection follows the curved glass. */}
        <Lightformer position={[-1.8, 1.6, 4]} rotation={[0, 0, 0.65]} scale={[16, 10, 1]}>
          <shaderMaterial
            fragmentShader={`
              varying vec2 pos;
              void main() {
                float light = 0.14 + 3.4 * exp(-30.0 * dot(pos, pos));
                gl_FragColor = vec4(vec3(light), 1.0);
              }
            `}
            side={DoubleSide}
            vertexShader={`
              varying vec2 pos;
              void main() {
                pos = position.xy;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              }
            `}
          />
        </Lightformer>
        <Lightformer intensity={4} position={[-3, 4, 2]} scale={[7, 1.2, 1]} />
        <Lightformer intensity={3} position={[3, -3, 3]} scale={[9, 1.7, 1]} />
        <Lightformer intensity={4} position={[-2, 1, -4]} scale={[25, 16, 1]} />
      </Environment>
      <pointLight intensity={12} position={[-2, 3, 3]} />
      <pointLight intensity={6} position={[3, -2, 2]} />
      <mesh position-z={0.01}>
        <circleGeometry args={[0.075, 48]} />
        <meshBasicMaterial color={styles.getPropertyValue('--color-ink').trim()} toneMapped={false} />
      </mesh>
      <mesh scale-z={0.38}>
        <torusGeometry args={[1.52, 0.34, 64, 160]} />
        <MeshTransmissionMaterial
          background={backdrop}
          chromaticAberration={0.035}
          clearcoat={1}
          envMapIntensity={theme === 'dark' ? 1 : 0.6}
          ior={1.45}
          resolution={256}
          roughness={0.07}
          samples={6}
          thickness={0.45}
          transmission={1}
        />
      </mesh>
    </>
  )
})
