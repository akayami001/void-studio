// src/pages/Impressum.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useT } from "../context/LanguageContext";

function Impressum() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] px-8 md:px-20 py-32">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="text-white/30 text-xs tracking-widest uppercase hover:text-white/60 transition-colors duration-300 mb-16 inline-block"
        >
          ← Back
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-thin text-white mb-2">Impressum</h1>
          <p className="text-white/30 text-sm mb-16">Angaben gemäß § 5 TMG</p>

          <div className="flex flex-col gap-12 text-white/50 text-sm leading-relaxed">
            <div>
              <h2 className="text-white/80 text-base font-light mb-4 tracking-wide">
                Verantwortlich
              </h2>
              <p>Void Studio</p>
              <p>Vorname Nachname</p>
              <p>Musterstraße 1</p>
              <p>12345 Berlin</p>
              <p>Deutschland</p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4 tracking-wide">
                Kontakt
              </h2>
              <p>E-Mail: hello@voidstudio.de</p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4 tracking-wide">
                Berufsbezeichnung
              </h2>
              <p>Webentwickler / Mediengestalter</p>
              <p>Freiberuflich tätig</p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4 tracking-wide">
                Steuerliche Angaben
              </h2>
              <p>Umsatzsteuer-ID gemäß § 27a UStG:</p>
              <p>DE[Ihre Steuer-ID hier eintragen]</p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4 tracking-wide">
                Haftungsausschluss
              </h2>
              <p className="mb-4">
                Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt.
                Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
                können wir jedoch keine Gewähr übernehmen.
              </p>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene
                Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
                verantwortlich.
              </p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4 tracking-wide">
                Urheberrecht
              </h2>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
                diesen Seiten unterliegen dem deutschen Urheberrecht. Die
                Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
                schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

export default Impressum;
