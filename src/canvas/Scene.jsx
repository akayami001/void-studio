// src/canvas/Scene.jsx
import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import Lights from './Lights'
import FloatingObjects from './FloatingObjects'
import ScrollManager from './ScrollManager'
import useMousePosition from '../hooks/useMousePosition'
import useScrollProgress from '../hooks/useScrollProgress'
import useIsMobile from '../hooks/useIsMobile'

function MouseParallax({ mouse, enabled }) {
  const { camera } = useThree()
  const offset = useRef(new Vector3())
  const targetOffset = useRef(new Vector3())

  useFrame(() => {
    if (!enabled) return

    targetOffset.current.set(
      mouse.current.x * 0.4,
      mouse.current.y * 0.4,
      0
    )
    offset.current.lerp(targetOffset.current, 0.05)
    camera.position.x += offset.current.x
    camera.position.y += offset.current.y
  })

  return null
}

function Scene() {
  const mouse          = useMousePosition()
  const scrollProgress = useScrollProgress()
  const isMobile       = useIsMobile()

  return (
    <Canvas
      camera={{
        position: [0, 0, 8],
        fov: isMobile ? 60 : 45,
        near: 0.1,
        far: 1000
      }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'transparent'
      }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'low-power' : 'high-performance'
      }}
      dpr={isMobile ? [1, 1] : [1, 2]}
    >
      <Lights />
      <ScrollManager scrollProgress={scrollProgress} />
      <MouseParallax mouse={mouse} enabled={!isMobile} />
      <FloatingObjects scrollProgress={scrollProgress} />
    </Canvas>
  )
}

export default Scene