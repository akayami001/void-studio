// src/components/Contact/Contact.jsx
import { useState, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import ContactObject from "../../canvas/ContactObject";
import { Link } from 'react-router-dom'
import { useT } from '../../context/LanguageContext'

const FORMSPREE_URL = import.meta.env.VITE_FORMSPREE_URL
if (!FORMSPREE_URL) {
  console.warn('VITE_FORMSPREE_URL is not set. Contact form will not work.')
}

const initialForm = { name: "", email: "", message: "" };

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const t = useT()

  function handleChange(e) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm(initialForm);
      } else {
        setStatus("error");
        setError("Something went wrong. Please try again or email directly.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  function SuccessState() {
    return (
      <motion.div
        className="flex flex-col items-center justify-center text-center py-20"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Animated checkmark ring */}
        <motion.div
          className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.2,
            type: "spring",
            stiffness: 200,
          }}
        >
          <motion.span
            className="text-white/60 text-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            ✓
          </motion.span>
        </motion.div>

        <motion.h3
          className="text-white text-2xl font-thin mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Message Received
        </motion.h3>

        <motion.p
          className="text-white/40 text-sm leading-relaxed max-w-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Thanks for reaching out. We'll get back to you within 1-2 business
          days.
        </motion.p>

        <motion.button
          onClick={() => setStatus("idle")}
          className="mt-10 text-xs tracking-widest uppercase text-white/30 hover:text-white/60 transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Send Another Message
        </motion.button>
      </motion.div>
    );
  }

  return (
    <section
      id="contact"
      className="w-full min-h-screen py-32 px-8 md:px-20"
      style={{
        background:
          "radial-gradient(ellipse at 30% 70%, rgba(20,20,50,0.5) 0%, #0a0a0a 70%)",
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
            Get In Touch
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="text-5xl md:text-6xl font-thin text-white leading-tight"
              style={{ textShadow: "0 0 80px rgba(180,200,255,0.2)" }}
            >
              Start a Project
            </h2>
            <p className="text-white/30 text-sm max-w-xs leading-relaxed">
              Tell us what you're building. We'll tell you how we can help.
            </p>
          </div>
          <div className="mt-10 h-px bg-white/10 w-full" />
        </motion.div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          {/* Left — form */}
          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <SuccessState key="success" />
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-6"
                >
                  {/* Name + Email row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-white/30 text-xs tracking-widest uppercase">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="bg-transparent border-b border-white/15 pb-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors duration-300"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-white/30 text-xs tracking-widest uppercase">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="bg-transparent border-b border-white/15 pb-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label className="text-white/30 text-xs tracking-widest uppercase">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      rows={6}
                      className="bg-transparent border-b border-white/15 pb-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors duration-300 resize-none"
                    />
                  </div>

                  {/* Error message */}
                  <AnimatePresence>
                    {error && (
                      <motion.p
                        className="text-red-400/80 text-xs tracking-wide"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    disabled={status === "submitting"}
                    className="self-start mt-2 px-10 py-3 border border-white/20 text-white/60 text-xs tracking-[0.3em] uppercase hover:border-white/50 hover:text-white transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === "submitting" ? (
                      <span className="flex items-center gap-3">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="inline-block w-3 h-3 border border-white/40 border-t-white/80 rounded-full"
                        />
                        Sending
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right — info + 3D */}
          <div className="md:col-span-5 flex flex-col gap-10">
            {/* 3D element */}
            <div className="h-48 relative hidden md:block">
              <Canvas
                camera={{ position: [0, 0, 4], fov: 40 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
              >
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={0.8} />
                <Environment preset="city" />
                <ContactObject />
              </Canvas>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-white/20 text-xs tracking-widest uppercase mb-2">
                  Email
                </p>
                <a
                  href="mailto:hello@voidstudio.de"
                  className="text-white/60
                text-sm hover:text-white transition-colors duration-300"
                >
                  hello@voidstudio.de
                </a>
              </div>

              <div>
                <p className="text-white/20 text-xs tracking-widest uppercase mb-2">
                  Location
                </p>
                <p className="text-white/60 text-sm">
                  Germany — Remote Worldwide
                </p>
              </div>

              <div>
                <p className="text-white/20 text-xs tracking-widest uppercase mb-2">
                  Response Time
                </p>
                <p className="text-white/60 text-sm">
                  Within 1–2 business days
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-white/10" />

            {/* Availability badge */}
            <div className="flex items-center gap-3">
              <motion.div
                className="w-2 h-2 rounded-full bg-green-400/80"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <p className="text-white/40 text-xs tracking-widest uppercase">
                Available for new projects
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      {/* Footer */}
      <div className="w-full max-w-7xl mx-auto mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-white/20 text-xs tracking-widest">
          {t("footer_rights")}
        </p>

        <div className="flex items-center gap-8">
          <Link
            to="/impressum"
            className="text-white/20 text-xs tracking-widest uppercase hover:text-white/50 transition-colors duration-300"
          >
            Impressum
          </Link>
          <Link
            to="/datenschutz"
            className="text-white/20 text-xs tracking-widest uppercase hover:text-white/50 transition-colors duration-300"
          >
            Datenschutz
          </Link>
          <p className="text-white/20 text-xs tracking-widest uppercase">
            {t("footer_built")}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
