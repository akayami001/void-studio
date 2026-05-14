// src/context/LanguageContext.jsx
import { createContext, useContext, useState } from "react";

export const LanguageContext = createContext();

export const translations = {
  en: {
    // Navbar
    nav_work: "Work",
    nav_services: "Services",
    nav_about: "About",
    nav_contact: "Contact",
    nav_cta: "Start a Project",

    // Hero
    hero_label: "Creative Studio — Berlin",
    hero_h1: "VOID",
    hero_h2: "STUDIO",
    hero_sub: "We build digital experiences that exist beyond the screen",
    hero_cta: "See Our Work",
    hero_scroll: "Scroll",

    // About
    about_label: "About the Studio",
    about_line1: "We are a digital studio",
    about_line2: "obsessed with the space between",
    about_line3: "technology and experience.",
    about_line4: "Based in Germany.",
    about_line5: "Building for clients who want",
    about_line6: "to be remembered.",
    about_stat1: "Years building",
    about_stat2: "Projects shipped",
    about_stat3: "Details obsessed over",

    // Services
    services_label: "What We Do",
    services_h2: "Services",
    services_sub:
      "Each project is built from scratch. No templates. No shortcuts. Just precise work, delivered on time.",
    services_cta: "Get in Touch",

    // Work
    work_label: "Selected Work",
    work_h2: "Projects",
    work_sub: "A selection of recent client work and personal projects.",
    work_view: "View Project",

    // Contact
    contact_label: "Get In Touch",
    contact_h2: "Start a Project",
    contact_sub:
      "Tell us what you're building. We'll tell you how we can help.",
    contact_name: "Name",
    contact_email: "Email",
    contact_message: "Message",
    contact_ph_name: "Your name",
    contact_ph_email: "your@email.com",
    contact_ph_msg: "Tell us about your project...",
    contact_send: "Send Message",
    contact_sending: "Sending",
    contact_success_h: "Message Received",
    contact_success_p:
      "Thanks for reaching out. We'll get back to you within 1-2 business days.",
    contact_another: "Send Another Message",
    contact_location: "Germany — Remote Worldwide",
    contact_response: "Within 1–2 business days",
    contact_available: "Available for new projects",
    footer_rights: "© 2024 Void Studio. All rights reserved.",
    footer_built: "Built with React + Three.js",
  },

  de: {
    // Navbar
    nav_work: "Arbeiten",
    nav_services: "Leistungen",
    nav_about: "Über uns",
    nav_contact: "Kontakt",
    nav_cta: "Projekt starten",

    // Hero
    hero_label: "Kreativagentur — Berlin",
    hero_h1: "VOID",
    hero_h2: "STUDIO",
    hero_sub:
      "Wir bauen digitale Erlebnisse, die über den Bildschirm hinausgehen",
    hero_cta: "Unsere Arbeiten",
    hero_scroll: "Scrollen",

    // About
    about_label: "Über das Studio",
    about_line1: "Wir sind ein digitales Studio",
    about_line2: "das den Raum zwischen",
    about_line3: "Technologie und Erlebnis neu definiert.",
    about_line4: "Ansässig in Deutschland.",
    about_line5: "Wir bauen für Kunden, die",
    about_line6: "unvergesslich sein wollen.",
    about_stat1: "Jahre Erfahrung",
    about_stat2: "Projekte geliefert",
    about_stat3: "Details perfektioniert",

    // Services
    services_label: "Was wir tun",
    services_h2: "Leistungen",
    services_sub:
      "Jedes Projekt wird von Grund auf neu gebaut. Keine Templates. Keine Abkürzungen. Präzise Arbeit, pünktlich geliefert.",
    services_cta: "Kontakt aufnehmen",

    // Work
    work_label: "Ausgewählte Arbeiten",
    work_h2: "Projekte",
    work_sub: "Eine Auswahl aktueller Kundenprojekte und eigener Arbeiten.",
    work_view: "Projekt ansehen",

    // Contact
    contact_label: "Kontakt",
    contact_h2: "Projekt starten",
    contact_sub:
      "Erzählen Sie uns von Ihrem Projekt. Wir sagen Ihnen, wie wir helfen können.",
    contact_name: "Name",
    contact_email: "E-Mail",
    contact_message: "Nachricht",
    contact_ph_name: "Ihr Name",
    contact_ph_email: "ihre@email.de",
    contact_ph_msg: "Erzählen Sie uns von Ihrem Projekt...",
    contact_send: "Nachricht senden",
    contact_sending: "Wird gesendet",
    contact_success_h: "Nachricht erhalten",
    contact_success_p:
      "Vielen Dank für Ihre Anfrage. Wir melden uns innerhalb von 1-2 Werktagen.",
    contact_another: "Weitere Nachricht senden",
    contact_location: "Deutschland — Weltweit remote",
    contact_response: "Innerhalb von 1–2 Werktagen",
    contact_available: "Verfügbar für neue Projekte",
    footer_rights: "© 2024 Void Studio. Alle Rechte vorbehalten.",
    footer_built: "Gebaut mit React + Three.js",
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useT() {
  const { lang } = useContext(LanguageContext);
  return (key) => translations[lang]?.[key] ?? translations["en"][key] ?? key;
}
