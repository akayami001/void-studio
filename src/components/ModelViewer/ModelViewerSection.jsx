import { Suspense, useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  useProgress,
} from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import Model from "../../canvas/ModelViewer";

const MODEL_URL =
  "https://threejs.org/examples/models/gltf/DamagedHelmet/glTF/DamagedHelmet.gltf";
// Loading progress bar
function Loader() {
  const { progress } = useProgress();
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
      <p className="text-white/30 text-xs tracking-[0.4em] uppercase mb-6">
        Loading Model
      </p>
      <div className="w-48 h-px bg-white/10 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-white/60"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear" }}
        />
      </div>
      <p className="text-white/20 text-xs mt-4">{Math.round(progress)}%</p>
    </div>
  );
}

const features = [
  {
    label: "Drag to Rotate",
    desc: "Full 360° inspection from any angle",
  },
  {
    label: "Scroll to Zoom",
    desc: "Examine fine details up close",
  },
  {
    label: "Real Materials",
    desc: "Physically accurate lighting and reflections",
  },
  {
    label: "Any Device",
    desc: "Touch and mouse support built in",
  },
];

const ModelViewerSection = () => {
  const [autoRotate, setAutoRotate] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef();

  // Only mount Canvas when section scrolls into view
  // Prevents WebGL context limit being hit on page load
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen py-32 px-8 md:px-20"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, rgba(20,20,40,0.5) 0%, #0a0a0a 70%)",
      }}
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-white/30 text-xs tracking-[0.5em] uppercase mb-6">
            3D Showcase
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="text-5xl md:text-6xl font-thin text-white leading-tight"
              style={{ textShadow: "0 0 80px rgba(180,200,255,0.2)" }}
            >
              Interactive Models
            </h2>
            <p className="text-white/30 text-sm max-w-xs leading-relaxed">
              Every product, property, or object — explorable in full 3D
              directly in the browser. No app required.
            </p>
          </div>
          <div className="mt-10 h-px bg-white/10 w-full" />
        </motion.div>

        {/* Viewer + info layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* 3D Viewer */}
          <div className="md:col-span-8 relative h-[500px] md:h-[600px]">
            {isVisible ? (
              <Suspense fallback={<Loader />}>
                <Canvas
                  camera={{ position: [0, 0, 4], fov: 40 }}
                  gl={{ antialias: true, alpha: true }}
                  style={{ background: "transparent" }}
                  shadows
                >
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
                  <Environment preset="studio" />
                  <Model url={MODEL_URL} autoRotate={autoRotate} />
                  <ContactShadows
                    position={[0, -1.2, 0]}
                    opacity={0.35}
                    scale={6}
                    blur={2.5}
                    far={3}
                  />
                  <OrbitControls
                    enablePan={false}
                    minDistance={2}
                    maxDistance={8}
                    onStart={() => setAutoRotate(false)}
                  />
                </Canvas>
              </Suspense>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center border border-white/5">
                <p className="text-white/20 text-xs tracking-widest uppercase">
                  Scroll to load model
                </p>
              </div>
            )}

            <motion.p
              className="absolute bottom-4 left-0 right-0 text-center text-white/20 text-xs tracking-widest uppercase pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: isVisible ? 1 : 0 }}
              transition={{ delay: 2, duration: 1 }}
            >
              Drag to rotate · Scroll to zoom
            </motion.p>
          </div>

          {/* Info panel */}
          <div className="md:col-span-4 flex flex-col gap-6 pt-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <h3 className="text-white font-light text-2xl mb-2">
                Damaged Helmet
              </h3>
              <p className="text-white/30 text-xs tracking-widest uppercase mb-6">
                Sample Product Model
              </p>
              <p className="text-white/40 text-sm leading-relaxed">
                This is how your product looks on the web. Fully interactive, no
                plugins, no app — just the model in the browser.
              </p>
            </motion.div>

            {/* Auto-rotate toggle */}
            <motion.button
              onClick={() => setAutoRotate((prev) => !prev)}
              className="flex items-center gap-3 text-xs tracking-widest uppercase text-white/40 hover:text-white/80 transition-colors duration-300"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div
                className="w-8 h-4 rounded-full border border-white/20 relative transition-colors duration-300"
                style={{
                  background: autoRotate
                    ? "rgba(180,200,255,0.2)"
                    : "transparent",
                }}
              >
                <div
                  className="absolute top-0.5 w-3 h-3 rounded-full bg-white/60 transition-all duration-300"
                  style={{ left: autoRotate ? "17px" : "2px" }}
                />
              </div>
              Auto Rotate
            </motion.button>

            <div className="h-px bg-white/10" />

            {/* Features */}
            <div className="flex flex-col gap-5">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <p className="text-white/70 text-sm font-light mb-1">
                    {feature.label}
                  </p>
                  <p className="text-white/25 text-xs leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              className="mt-4 pt-6 border-t border-white/10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-white/30 text-xs leading-relaxed mb-4">
                Have a product or property to showcase? Send us your 3D file.
              </p>

              <a
                href="#contact"
                className="text-xs tracking-widest uppercase text-white/50 border border-white/20 px-6 py-2.5 hover:border-white/50 hover:text-white transition-all duration-300 inline-block"
              >
                Start a Project
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelViewerSection;
