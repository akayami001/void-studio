// src/canvas/FloatingObjects.jsx
import { useRef, memo } from "react";
import { useFrame } from "@react-three/fiber";

function FloatingMesh({
  position,
  geometry,
  size,
  speed,
  color,
  wireframe,
  scrollProgress,
}) {
  const meshRef = useRef();
  const smoothProgress = useRef(0);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    smoothProgress.current +=
      (scrollProgress.current - smoothProgress.current) * 0.06;

    const p = smoothProgress.current;

    meshRef.current.rotation.x += delta * speed * 0.5;
    meshRef.current.rotation.y += delta * speed;

    const targetScale = 1 - p * 0.6;
    meshRef.current.scale.setScalar(targetScale);

    meshRef.current.position.x = position[0] + position[0] * p * 0.15;
    meshRef.current.position.y = position[1] + position[1] * p * 0.15;
    meshRef.current.position.z = position[2] - p * 0.8;

    if (meshRef.current.material) {
      meshRef.current.material.opacity = 1 - p * 0.8;
      meshRef.current.material.transparent = true;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      {geometry === "icosahedron" && <icosahedronGeometry args={[size, 0]} />}
      {geometry === "box" && <boxGeometry args={[size, size, size]} />}
      {geometry === "torus" && (
        <torusGeometry args={[size, size * 0.4, 16, 32]} />
      )}
      {geometry === "octahedron" && <octahedronGeometry args={[size, 0]} />}
      <meshStandardMaterial
        color={color}
        wireframe={wireframe}
        roughness={0.3}
        metalness={0.8}
        transparent={true}
      />
    </mesh>
  );
}

const objects = [
  {
    id: 1,
    position: [-4, 2, -2],
    geometry: "icosahedron",
    size: 0.6,
    speed: 0.4,
    color: "#ffffff",
    wireframe: true,
  },
  {
    id: 2,
    position: [4, -1, -1],
    geometry: "box",
    size: 0.7,
    speed: 0.3,
    color: "#888888",
    wireframe: false,
  },
  {
    id: 3,
    position: [-2, -3, 1],
    geometry: "torus",
    size: 0.5,
    speed: 0.6,
    color: "#ffffff",
    wireframe: true,
  },
  {
    id: 4,
    position: [3, 3, -3],
    geometry: "octahedron",
    size: 0.8,
    speed: 0.2,
    color: "#aaaaaa",
    wireframe: false,
  },
  {
    id: 5,
    position: [0, 4, -2],
    geometry: "icosahedron",
    size: 0.4,
    speed: 0.7,
    color: "#ffffff",
    wireframe: true,
  },
  {
    id: 6,
    position: [-5, 0, -1],
    geometry: "box",
    size: 0.5,
    speed: 0.5,
    color: "#666666",
    wireframe: false,
  },
  {
    id: 7,
    position: [2, -4, -2],
    geometry: "octahedron",
    size: 0.6,
    speed: 0.35,
    color: "#ffffff",
    wireframe: true,
  },
  {
    id: 8,
    position: [-3, 4, -3],
    geometry: "torus",
    size: 0.4,
    speed: 0.45,
    color: "#999999",
    wireframe: false,
  },
];

// Memo — only re-renders if scrollProgress ref changes (it won't)
const FloatingObjects = memo(function FloatingObjects({ scrollProgress }) {
  return (
    <>
      {objects.map((obj) => (
        <FloatingMesh
          key={obj.id}
          position={obj.position}
          geometry={obj.geometry}
          size={obj.size}
          speed={obj.speed}
          color={obj.color}
          wireframe={obj.wireframe}
          scrollProgress={scrollProgress}
        />
      ))}
    </>
  );
});

export default FloatingObjects;
