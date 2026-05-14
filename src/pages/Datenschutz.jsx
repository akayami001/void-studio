// src/pages/Datenschutz.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Datenschutz() {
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
          <h1 className="text-4xl font-thin text-white mb-2">
            Datenschutzerklärung
          </h1>
          <p className="text-white/30 text-sm mb-16">
            Gemäß DSGVO (EU) 2016/679
          </p>

          <div className="flex flex-col gap-12 text-white/50 text-sm leading-relaxed">
            <div>
              <h2 className="text-white/80 text-base font-light mb-4">
                1. Verantwortlicher
              </h2>
              <p>
                Verantwortlicher für die Datenverarbeitung auf dieser Website
                ist: Void Studio, [Ihre Adresse], Deutschland. E-Mail:
                hello@voidstudio.de
              </p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4">
                2. Erhebung und Speicherung personenbezogener Daten
              </h2>
              <p className="mb-4">
                Beim Besuch unserer Website werden automatisch Informationen
                allgemeiner Natur erfasst. Diese Informationen (Server-Logfiles)
                beinhalten etwa die Art des Webbrowsers, das verwendete
                Betriebssystem, den Domainnamen Ihres Internet-Service-Providers
                und Ähnliches.
              </p>
              <p>
                Dies sind ausschließlich Informationen, welche keine
                Rückschlüsse auf Ihre Person zulassen. Diese Informationen sind
                technisch notwendig, um von Ihnen angeforderte Inhalte von
                Webseiten korrekt auszuliefern und fallen bei Nutzung des
                Internets zwingend an.
              </p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4">
                3. Kontaktformular
              </h2>
              <p className="mb-4">
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen,
                werden Ihre Angaben aus dem Anfrageformular inklusive der von
                Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der
                Anfrage und für den Fall von Anschlussfragen bei uns
                gespeichert.
              </p>
              <p>
                Die Verarbeitung der in das Kontaktformular eingegebenen Daten
                erfolgt ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6
                Abs. 1 lit. a DSGVO). Die für die Benutzung des Kontaktformulars
                von uns erhobenen personenbezogenen Daten werden nach Erledigung
                der von Ihnen gestellten Anfrage gelöscht.
              </p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4">
                4. Drittanbieter — Formspree
              </h2>
              <p>
                Für die Verarbeitung von Kontaktformular-Anfragen nutzen wir den
                Dienst Formspree (Formspree Inc., USA). Ihre eingegebenen Daten
                werden auf Servern von Formspree verarbeitet. Weitere
                Informationen finden Sie in der Datenschutzerklärung von
                Formspree unter formspree.io/legal/privacy-policy.
              </p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4">
                5. Ihre Rechte
              </h2>
              <p className="mb-4">
                Sie haben jederzeit das Recht auf unentgeltliche Auskunft über
                Ihre gespeicherten personenbezogenen Daten, deren Herkunft und
                Empfänger und den Zweck der Datenverarbeitung sowie ein Recht
                auf Berichtigung, Sperrung oder Löschung dieser Daten.
              </p>
              <p>
                Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten
                können Sie sich jederzeit unter der im Impressum angegebenen
                Adresse an uns wenden.
              </p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4">
                6. Hosting
              </h2>
              <p>
                Diese Website wird bei Vercel Inc. (USA) gehostet. Vercel ist
                zertifiziert unter dem EU-US Data Privacy Framework. Weitere
                Informationen: vercel.com/legal/privacy-policy
              </p>
            </div>

            <div>
              <h2 className="text-white/80 text-base font-light mb-4">
                7. Cookies
              </h2>
              <p>
                Diese Website verwendet keine Tracking-Cookies. Es werden
                ausschließlich technisch notwendige Daten verarbeitet, die für
                den Betrieb der Website erforderlich sind.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

export default Datenschutz;
