// src/components/Hero/Hero.jsx
import { motion } from "framer-motion";
import { useT } from "../../context/LanguageContext";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

function Hero() {
  const t = useT();

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
      <motion.div
        className="flex flex-col items-center text-center px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="text-white/30 text-xs tracking-[0.6em] uppercase mb-4 md:mb-8"
        >
          {t("hero_label")}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-[clamp(4rem,12vw,9rem)] font-thin tracking-tight text-white leading-none mb-2"
        >
          {t("hero_h1")}
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-[clamp(4rem,12vw,9rem)] font-thin tracking-tight text-white/10 leading-none mb-12"
        >
          {t("hero_h2")}
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-white/40 text-sm tracking-widest max-w-xs leading-loose px-4 md:px-0"
        >
          {t("hero_sub")}
        </motion.p>

        <motion.button
          variants={itemVariants}
          className="mt-6 md:mt-10 px-8 py-3 border border-white/20 text-white/50 text-xs tracking-[0.3em] uppercase pointer-events-auto cursor-pointer"
          whileHover={{
            borderColor: "rgba(255,255,255,0.6)",
            color: "rgba(255,255,255,1)",
            transition: { duration: 0.3 },
          }}
          whileTap={{ scale: 0.97 }}
        >
          {t("hero_cta")}
        </motion.button>
      </motion.div>

      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-white/20 text-[10px] tracking-[0.4em] uppercase">
          {t("hero_scroll")}
        </span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}

export default Hero;
