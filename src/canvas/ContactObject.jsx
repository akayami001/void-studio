// src/canvas/ContactObject.jsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Torus } from '@react-three/drei'

function ContactObject() {
  const torusRef  = useRef()
  const innerRef  = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime

    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.2
      torusRef.current.rotation.y = t * 0.15
      torusRef.current.position.y = Math.sin(t * 0.4) * 0.1
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.3
      innerRef.current.rotation.z =  t * 0.2
    }
  })

  return (
    <group>
      {/* Outer torus — slow rotation */}
      <mesh ref={torusRef}>
        <torusGeometry args={[1.4, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Second torus — perpendicular */}
      <mesh ref={innerRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.0, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#aaaaff"
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Center sphere — breathing */}
      <mesh>
        <sphereGeometry args={[0.25, 32, 32]} />
        <MeshDistortMaterial
          color="#ffffff"
          roughness={0.1}
          metalness={0.8}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  )
}

export default ContactObject