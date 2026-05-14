import { Suspense } from "react";
import Scene from "../canvas/Scene";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import Work from "../components/Work/Work";
import ModelViewerSection from "../components/ModelViewer/ModelViewerSection";
import Contact from "../components/Contact/Contact";

const Home = () => {
  return (
    <main className="w-full min-h-screen bg-[#0a0a0a]">
      {/* Hero — 3D canvas + text */}
      <section
        id="hero"
        className="h-screen relative overflow-hidden"
        style={{ height: "100svh" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
        <Hero />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      </section>

      {/* Content sections */}
      <About />
      <Services />
      <Work />
      <ModelViewerSection />
      {/* Contact placeholder */}
      <Contact />
    </main>
  );
};

export default Home;
