import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Environment, ContactShadows } from '@react-three/drei'
import { Box3, Vector3 } from 'three'
import { Canvas } from '@react-three/fiber'

function Model({ url, autoRotate }) {
  const modelRef = useRef()
  const { scene } = useGLTF(url)

  // Normalize scale and center on load
  useEffect(() => {
    if (!scene) return

    const box = new Box3().setFromObject(scene)
    const size = new Vector3()
    const center = new Vector3()

    box.getSize(size)
    box.getCenter(center)

    // Scale so largest dimension = 2 units
    const maxDim = Math.max(size.x, size.y, size.z)
    const scale = 2 / maxDim

    scene.scale.setScalar(scale)

    // Center at origin
    scene.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    )
  }, [scene])

  // Slow auto-rotation
  useFrame((state, delta) => {
    if (!modelRef.current || !autoRotate) return
    modelRef.current.rotation.y += delta * 0.3
  })

  return (
    <primitive
      ref={modelRef}
      object={scene}
      dispose={null}
    />
  )
}

const ModelViewerScene = ({ url }) => {
 return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      shadows
    >
      {/* Lights */}
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight
        position={[-5, -2, -5]}
        intensity={0.2}
        color="#8888ff"
      />

      {/* Environment — wraps scene in HDR lighting */}
      <Environment preset="studio" />

      {/* The model */}
      <Model url={url} autoRotate={true} />

      {/* Soft ground shadow */}
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.4}
        scale={6}
        blur={2}
        far={3}
        color="#000000"
      />

    </Canvas>
  )
}

export { ModelViewerScene }
export default Model