import React from "react";

const areas = [
  "Derecho Civil",
  "Derecho Laboral",
  "Derecho de Familia",
  "ART / Accidentes",
  "Sucesiones",
  "Derecho Previsional",
];

export default function Especialidades() {
  return (
    <section className="py-20 bg-white px-6">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-10">
        Áreas de Especialización
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {areas.map((a, i) => (
          <div
            key={i}
            className="border border-gray-200 p-6 rounded-lg shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">{a}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
