import { Suspense, useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import ProjectCard3D from "../../canvas/ProjectCard3D";

const projects = [
  {
    id: 1,
    title: "Immobilien Gruppe München",
    category: "Real Estate Visualization",
    year: "2024",
    imageUrl:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    position: [-3.2, 0, 0],
  },
  {
    id: 2,
    title: "Produktkonfigurator 3D",
    category: "3D Product Showcase",
    year: "2024",
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    position: [0, 0, 0],
  },
  {
    id: 3,
    title: "Studio Architektur Berlin",
    category: "Interactive Website",
    year: "2023",
    imageUrl:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80",
    position: [3.2, 0, 0],
  },
];

const Work = () => {
  const [canvasVisible, setCanvasVisible] = useState(false);
  const sectionRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setCanvasVisible(true);
      },
      { threshold: 0.05 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="w-full min-h-screen py-32 px-8 md:px-20"
      style={{
        background:
          "radial-gradient(ellipse at 60% 30%, rgba(30,20,50,0.4) 0%, #0a0a0a 70%)",
      }}
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-white/30 text-xs tracking-[0.5em] uppercase mb-6">
            Selected Work
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-5xl md:text-6xl font-thin text-white  section-glow">
              Projects
            </h2>
            <p className="text-white/30 text-sm max-w-xs leading-relaxed">
              A selection of recent client work and personal projects.
            </p>
          </div>
          <div className="mt-10 h-px bg-white/10 w-full" />
        </motion.div>

        {/* 3D Canvas — lazy loaded */}
        <div className="w-full h-[400px] mb-12 relative">
          {canvasVisible ? (
            <Suspense
              fallback={
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-white/20 text-xs tracking-widest uppercase">
                    Loading
                  </p>
                </div>
              }
            >
              <Canvas
                camera={{ position: [0, 0, 6], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
              >
                <ambientLight intensity={0.6} />
                <directionalLight position={[5, 5, 5]} intensity={0.8} />
                <directionalLight
                  position={[-5, -2, -3]}
                  intensity={0.3}
                  color="#6666ff"
                />
                <Environment preset="city" />
                {projects.map((project, i) => (
                  <ProjectCard3D
                    key={project.id}
                    position={project.position}
                    imageUrl={project.imageUrl}
                    index={i}
                  />
                ))}
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  rotateSpeed={0.3}
                  minPolarAngle={Math.PI / 2.5}
                  maxPolarAngle={Math.PI / 1.8}
                />
              </Canvas>
            </Suspense>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center border border-white/5">
              <p className="text-white/15 text-xs tracking-widest uppercase">
                Scroll to load
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-2">
          {/* First project — large featured */}
          <motion.div
            className="md:col-span-7 bg-[rgba(255,255,255,0.02)] border border-white/8 p-10 group cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
            }}
            whileHover={{
              background: "rgba(255,255,255,0.04)",
              transition: { duration: 0.3 },
            }}
          >
            <div className="flex items-start justify-between mb-6">
              <span className="text-white/20 text-xs tracking-widest">01</span>
              <span className="text-white/20 text-xs">{projects[0].year}</span>
            </div>
            <h3 className="text-white font-light text-2xl mb-3 group-hover:text-white/70 transition-colors duration-300">
              {projects[0].title}
            </h3>
            <p className="text-white/30 text-xs tracking-widest uppercase mb-8">
              {projects[0].category}
            </p>
            <p className="text-white/30 text-sm leading-relaxed max-w-sm">
              A complete visual identity and interactive web experience built to
              convert property browsers into buyers.
            </p>
            <div className="mt-10 flex items-center gap-3 text-white/30 group-hover:text-white/60 transition-colors duration-300">
              <span className="text-xs tracking-widest uppercase">
                View Project
              </span>
              <span className="text-sm group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </div>
          </motion.div>

          {/* Right column — two smaller cards stacked */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {projects.slice(1).map((project, i) => (
              <motion.div
                key={project.id}
                className="flex-1 bg-[rgba(255,255,255,0.02)] border border-white/8 p-8 group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: (i + 1) * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.4)" }}
                whileHover={{
                  background: "rgba(255,255,255,0.04)",
                  transition: { duration: 0.3 },
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-white/20 text-xs tracking-widest">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <span className="text-white/20 text-xs">{project.year}</span>
                </div>
                <h3 className="text-white font-light text-lg mb-2 group-hover:text-white/70 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-white/30 text-xs tracking-widest uppercase mb-6">
                  {project.category}
                </p>
                <div className="flex items-center gap-2 text-white/20 group-hover:text-white/50 transition-colors duration-300">
                  <span className="text-xs tracking-widest uppercase">
                    View
                  </span>
                  <span className="text-xs group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
