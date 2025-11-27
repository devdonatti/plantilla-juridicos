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
    </>
  );
}
