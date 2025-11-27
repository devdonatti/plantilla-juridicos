import React from "react";

export default function HeroLegal() {
  return (
    <section className="bg-[#0d0d0d] text-white py-24 px-6 flex flex-col items-center text-center">
      <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">
        Asesoría Jurídica Profesional
      </h1>
      <p className="text-gray-300 max-w-2xl mb-8">
        Soluciones legales con transparencia, experiencia y compromiso.
      </p>
      <a
        href="https://wa.me/5491122334455"
        className="bg-yellow-600 hover:bg-yellow-700 px-8 py-3 rounded-md text-lg font-semibold transition-all"
      >
        Agendar consulta
      </a>
    </section>
  );
}
