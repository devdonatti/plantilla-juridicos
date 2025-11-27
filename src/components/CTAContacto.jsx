import React from "react";

export default function CTAContacto() {
  return (
    <section className="py-16 bg-yellow-600 text-black text-center px-6">
      <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
        Atención rápida y personalizada
      </h2>
      <p className="mb-6 text-lg">
        Consultanos por tu caso y recibí asesoramiento profesional.
      </p>
      <a
        href="https://wa.me/5491122334455"
        className="bg-black text-white px-8 py-3 rounded-md text-lg font-semibold"
      >
        Contactar por WhatsApp
      </a>
    </section>
  );
}
