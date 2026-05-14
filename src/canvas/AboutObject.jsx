import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";

const AboutObject = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;

    // Slow continuous rotation
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;

    // Gentle floating on Y axis using sine wave
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2, 4]} />
      <MeshDistortMaterial
        color="#ffffff"
        roughness={0.1}
        metalness={0.9}
        distort={0.15}
        speed={1.5}
        wireframe={false}
      />
    </mesh>
  );
};

export default AboutObject;
