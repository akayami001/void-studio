// src/canvas/Lights.jsx
import { memo } from "react";

const Lights = memo(function Lights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight
        position={[-5, -2, -5]}
        intensity={0.4}
        color="#8888ff"
      />
      <pointLight position={[0, -4, 3]} intensity={0.6} color="#ffffff" />
    </>
  );
});

export default Lights;
