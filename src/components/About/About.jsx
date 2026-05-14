// src/components/About/About.jsx
import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AboutObject from '../../canvas/AboutObject'

gsap.registerPlugin(ScrollTrigger)

const lines = [
  { text: 'We are a digital studio',         size: 'text-3xl' },
  { text: 'obsessed with the space between', size: 'text-3xl' },
  { text: 'technology and experience.',      size: 'text-3xl' },
  { text: 'Based in Germany.',               size: 'text-xl mt-8' },
  { text: 'Building for clients who want',   size: 'text-xl' },
  { text: 'to be remembered.',               size: 'text-xl' },
]

const stats = [
  { value: '3+',  label: 'Years building' },
  { value: '20+', label: 'Projects shipped' },
  { value: '∞',   label: 'Details obsessed over' },
]

function About() {
  const sectionRef  = useRef()
  const [canvasVisible, setCanvasVisible] = useState(false)

  // Lazy load Canvas — only mount when section visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCanvasVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    // Store only THIS component's triggers
    const triggers = []

    const lineEls = gsap.utils.toArray('.about-line')
    lineEls.forEach((line, i) => {
      const t = ScrollTrigger.create({
        trigger: line,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
        onEnter: () => gsap.to(line, {
          y: 0, opacity: 1, duration: 0.8,
          ease: 'power2.out', delay: i * 0.08
        }),
        onLeaveBack: () => gsap.to(line, {
          y: 40, opacity: 0, duration: 0.4,
          ease: 'power2.in'
        }),
      })
      triggers.push(t)

      // Set initial state
      gsap.set(line, { y: 40, opacity: 0 })
    })

    const statEls = gsap.utils.toArray('.stat-value')
    statEls.forEach((stat, i) => {
      const t = ScrollTrigger.create({
        trigger: stat,
        start: 'top 95%',
        toggleActions: 'play none none reverse',
        onEnter: () => gsap.to(stat, {
          y: 0, opacity: 1, scale: 1,
          duration: 0.9, ease: 'power3.out', delay: i * 0.15
        }),
        onLeaveBack: () => gsap.to(stat, {
          y: 50, opacity: 0, scale: 0.8,
          duration: 0.4
        }),
      })
      triggers.push(t)

      gsap.set(stat, { y: 50, opacity: 0, scale: 0.8 })
    })

    // Cleanup — only kill THIS component's triggers
    return () => triggers.forEach(t => t.kill())
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="w-full min-h-screen flex items-center py-32 px-8 md:px-20"
      style={{
        background:
          'radial-gradient(ellipse at 70% 50%, rgba(30,30,60,0.4) 0%, #0a0a0a 70%)'
      }}
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">

        <div>
          <p className="about-line text-white/30 text-xs tracking-[0.5em] uppercase mb-12">
            About the Studio
          </p>

          <div className="mb-16">
            {lines.map((line, i) => (
              <p
                key={i}
                className={`about-line font-thin text-white leading-snug ${line.size}`}
              >
                {line.text}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-10">
            {stats.map((stat, i) => (
              <div key={i} className="stat-value opacity-0">
                <p className="text-3xl font-thin text-white mb-1"
                   style={{ textShadow: '0 0 40px rgba(180,200,255,0.2)' }}>
                  {stat.value}
                </p>
                <p className="text-xs text-white/30 tracking-widest uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Lazy Canvas */}
        <div className="hidden md:block h-[500px] relative">
          {canvasVisible ? (
            <Canvas
              camera={{ position: [0, 0, 5], fov: 45 }}
              gl={{ antialias: true, alpha: true }}
              style={{ background: 'transparent' }}
            >
              <ambientLight intensity={0.4} />
              <directionalLight position={[5, 5, 5]} intensity={1} />
              <directionalLight
                position={[-5, -3, -5]}
                intensity={0.3}
                color="#8888ff"
              />
              <AboutObject />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                rotateSpeed={0.3}
                autoRotate
                autoRotateSpeed={1}
              />
            </Canvas>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-white/5" />
            </div>
          )}
        </div>

      </div>
    </section>
  )
}

export default About