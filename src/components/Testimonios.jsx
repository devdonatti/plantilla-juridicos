import React from "react";

const testimonios = [
  {
    nombre: "María L.",
    texto:
      "Excelente atención. Me explicaron todo con claridad y resolvieron mi caso rápidamente.",
  },
  {
    nombre: "Jorge S.",
    texto: "Muy profesionales. Altamente recomendados.",
  },
];

export default function Testimonios() {
  return (
    <section className="py-20 bg-gray-50 px-6">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-10">
        Opiniones de Nuestros Clientes
      </h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        {testimonios.map((t, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow">
            <p className="text-gray-600 mb-4">“{t.texto}”</p>
            <h4 className="font-semibold text-lg">{t.nombre}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
