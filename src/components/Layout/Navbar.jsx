// src/components/Layout/Navbar.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage, useT } from "../../context/LanguageContext";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = useT();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 60);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { key: "nav_work", href: "#work" },
    { key: "nav_services", href: "#services" },
    { key: "nav_about", href: "#about" },
    { key: "nav_contact", href: "#contact" },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
      style={{
        background: scrolled ? "rgba(10,10,10,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.06)"
          : "1px solid transparent",
        transition: "all 0.4s ease",
      }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {/* Logo */}

      <a
        href="#"
        className="text-white font-light tracking-[0.3em] text-sm uppercase"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        Void Studio
      </a>

      {/* Nav links */}
      <div className="hidden md:flex gap-10 items-center">
        {navItems.map((item, i) => (
          <motion.a
            key={item.key}
            href={item.href}
            className="text-white/40 hover:text-white text-xs tracking-[0.25em] uppercase transition-colors duration-300 relative group"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
          >
            {t(item.key)}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-white/40 group-hover:w-full transition-all duration-300" />
          </motion.a>
        ))}
      </div>

      {/* Right side — lang toggle + CTA */}
      <div className="flex items-center gap-6">
        {/* Language toggle */}
        <motion.button
          onClick={() => setLang(lang === "en" ? "de" : "en")}
          className="text-xs tracking-[0.2em] uppercase text-white/30 hover:text-white/70 transition-colors duration-300 flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          title={lang === "en" ? "Auf Deutsch wechseln" : "Switch to English"}
        >
          <span className={lang === "en" ? "text-white/70" : "text-white/25"}>
            EN
          </span>
          <span className="text-white/15">|</span>
          <span className={lang === "de" ? "text-white/70" : "text-white/25"}>
            DE
          </span>
        </motion.button>

        {/* CTA */}
        <motion.a
          href="#contact"
          className="hidden md:block text-xs tracking-[0.25em] uppercase px-5 py-2 border border-white/20 text-white/50 hover:border-white/40 hover:text-white transition-all duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          {t("nav_cta")}
        </motion.a>
      </div>
    </motion.nav>
  );
}

export default Navbar;
