import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useIsMobile from "../../hooks/useIsMobile";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    number: "01",
    title: "Interactive 3D Websites",
    description:
      "Websites that move, react, and remember. Built with Three.js and React for companies that want to stand out from template-built competitors.",
    tags: ["Mittelstand", "Agencies", "Startups"],
    accent: "#ffffff",
  },
  {
    id: 2,
    number: "02",
    title: "3D Product Showcase",
    description:
      "Your product in full 3D — rotatable, zoomable, configurable. Replace flat photography with interactive models clients can explore.",
    tags: ["E-Commerce", "Hersteller", "Retail"],
    accent: "#aaaaaa",
  },
  {
    id: 3,
    number: "03",
    title: "Real Estate Visualization",
    description:
      "Immersive property presentations with 3D walkthroughs. Help buyers experience a space before it exists.",
    tags: ["Immobilien", "Architektur", "Projektentwickler"],
    accent: "#888888",
  },
  {
    id: 4,
    number: "04",
    title: "Web Application Development",
    description:
      "Full-stack applications built on React and Node. From internal tools to customer-facing platforms — built to scale and maintain.",
    tags: ["SaaS", "Enterprise", "Startups"],
    accent: "#666666",
  },
];

function ServiceCard({ service, index }) {
  const cardRef = useRef();
  const isMobile = useIsMobile();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e) {
    if (isMobile) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (y - 0.5) * -16, y: (x - 0.5) * 16 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  }

  function handleMouseEnter() {
    if (!isMobile) setIsHovered(true);
  }

  const cardStyle = isMobile
    ? {
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.08)",
      }
    : {
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.02 : 1})`,
        transition: isHovered ? "transform 0.1s ease" : "transform 0.6s ease",
        background: isHovered
          ? "rgba(255,255,255,0.04)"
          : "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: isHovered
          ? "0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)"
          : "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
        willChange: "transform",
      };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className="service-card relative p-10 cursor-default h-full"
      style={cardStyle}
    >
      {/* Service number */}
      <p className="text-white/15 text-5xl font-thin mb-6 leading-none">
        {service.number}
      </p>

      {/* Title */}
      <h3 className="text-white text-xl font-light mb-4 leading-snug">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-white/40 text-sm leading-relaxed mb-8">
        {service.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] tracking-widest uppercase text-white/30 border border-white/10 px-3 py-1"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Hover glow corner */}
      {isHovered && (
        <div
          className="absolute top-0 right-0 w-20 h-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at top right, rgba(255,255,255,0.06), transparent 70%)",
          }}
        />
      )}
    </div>
  );
}

const Services = () => {
  useEffect(() => {
    // Store only THIS component's triggers
    const triggers = [];

    const cards = gsap.utils.toArray(".service-card");
    cards.forEach((card, i) => {
      gsap.set(card, { opacity: 0, y: 60 });

      const t = ScrollTrigger.create({
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none reverse",
        onEnter: () =>
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            delay: i * 0.1,
          }),
        onLeaveBack: () =>
          gsap.to(card, {
            opacity: 0,
            y: 60,
            duration: 0.4,
          }),
      });
      triggers.push(t);
    });

    // Kill only this component's triggers
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="services"
      className="w-full min-h-screen py-32 px-8 md:px-20"
      style={{
        background:
          "radial-gradient(ellipse at 30% 50%, rgba(20,40,30,0.3) 0%, #0a0a0a 70%)",
      }}
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-20">
          <p className="text-white/30 text-xs tracking-[0.5em] uppercase mb-6">
            What We Do
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="text-5xl md:text-6xl font-thin text-white leading-tight section-glow"
              style={{ textShadow: "0 0 80px rgba(180,200,255,0.2)" }}
            >
              Services
            </h2>
            <p className="text-white/30 text-sm max-w-xs leading-relaxed">
              Each project is built from scratch. No templates. No shortcuts.
              Just precise work, delivered on time.
            </p>
          </div>

          {/* Divider line */}
          <div className="mt-10 h-px bg-white/10 w-full" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div key={service.id} className="bg-[#0a0a0a] gradient-border">
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-white/40 text-sm leading-relaxed max-w-md">
            Not sure which service fits your project? Send a message — we'll
            figure it out together.
          </p>
          <a
            href="#contact"
            className="text-white text-sm tracking-[0.3em]
          uppercase border border-white/20 px-8 py-3 hover:border-white/60
          hover:bg-white/5 transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
