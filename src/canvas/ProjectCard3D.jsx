import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

const ProjectCard3D = ({ position, imageUrl, index }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  const texture = useTexture(imageUrl);

  // Lerp targets
  const targetState = useRef({
    z: 0,
    rotX: 0,
    rotY: 0,
    scale: 1,
  });

  useFrame((state) => {
    if (!meshRef.current) return;

    // Update targets based on hover
    targetState.current.z = hovered ? 0.9 : 0;
    targetState.current.scale = hovered ? 1.05 : 1;

    // Subtle idle rotation using sine wave — different phase per card
    const idleRotY =
      Math.sin(state.clock.elapsedTime * 0.3 + index * 1.5) * 0.03;

    targetState.current.rotY = hovered ? 0 : idleRotY;

    // Lerp everything smoothly
    meshRef.current.position.z +=
      (targetState.current.z - meshRef.current.position.z) * 0.08;

    meshRef.current.rotation.y +=
      (targetState.current.rotY - meshRef.current.rotation.y) * 0.05;

    const currentScale = meshRef.current.scale.x;
    const newScale =
      currentScale + (targetState.current.scale - currentScale) * 0.08;
    meshRef.current.scale.setScalar(newScale);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <planeGeometry args={[2.8, 1.9]} />
      <meshStandardMaterial map={texture} roughness={0.4} metalness={0.1} />
    </mesh>
  );
};

export default ProjectCard3D;
