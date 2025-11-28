import HeroLegal from "../components/HeroLegal";
import React from "react";

import ServiciosLegales from "../components/ServiciosLegales";
import SobreNosotros from "../components/SobreNosotros";
import Especialidades from "../components/Especialidades";
import Testimonios from "../components/Testimonios";
import CTAContacto from "../components/CTAContacto";
import FooterLegal from "../components/FooterLegal";

export default function Home() {
  return (
    <>
      <HeroLegal />
      <ServiciosLegales />
      <SobreNosotros />
      <Especialidades />
      <Testimonios />
      <CTAContacto />
      <FooterLegal />
      {/* --- BOTÓN FLOTANTE WHATSAPP (sin mensaje) --- */}
      <a
        href="https://wa.me/5491122334455"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50"
      >
        <img
          src="/wp.jpg"
          alt="WhatsApp"
          className="w-14 h-14 rounded-full shadow-xl hover:scale-110 transition-all"
        />
      </a>
    </>
  );
}
