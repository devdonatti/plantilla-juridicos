import React, { useState } from "react";

export default function HeroLegal() {
  const [isOpen, setIsOpen] = useState(false);
  const [nombre, setNombre] = useState("");
  const [tema, setTema] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const mensaje = `Hola Estudio Jurídico Garcia, mi nombre es ${nombre}, quería consultar por el área de ${tema}, quisiera agendar una consulta.`;

    const url = `https://wa.me/5491170618004?text=${encodeURIComponent(
      mensaje
    )}`;

    window.open(url, "_blank");
  };

  const areasLegales = [
    "Jubilaciones",
    "Derecho Laboral",
    "Derecho de Familia",
    "Sucesiones",
    "Accidentes de Tránsito",
    "Derecho Penal",
    "Contratos",
    "Defensa del Consumidor",
    "Asesoría Empresarial",
    "Otro (Especificar)",
  ];

  return (
    <section className="bg-[#0d0d0d] text-white py-24 px-6 flex flex-col items-center text-center relative">
      <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">
        Asesoría Jurídica Profesional
      </h1>

      <p className="text-gray-300 max-w-2xl mb-8">
        Soluciones legales con transparencia, experiencia y compromiso.
      </p>

      <button
        onClick={() => setIsOpen(true)}
        className="bg-yellow-600 hover:bg-yellow-700 px-8 py-3 rounded-md text-lg font-semibold transition-all"
      >
        Agendar consulta
      </button>

      {/* --- Modal --- */}
      {isOpen && (
        <div className="fixed inset-0 bg-white bg-opacity-70 backdrop-blur-sm flex items-center justify-center px-6 z-50">
          <div className="bg-[#1a1a1a] p-8 rounded-xl w-full max-w-md shadow-xl relative">
            {/* Botón cerrar */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-4 text-center">
              Agendar consulta
            </h2>

            <form onSubmit={handleSubmit}>
              {/* Nombre */}
              <div className="flex flex-col text-left mb-4">
                <label className="mb-1 text-gray-300">Nombre y apellido</label>
                <input
                  type="text"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="p-3 rounded-md bg-slate-100 text-black border border-slate-300 focus:border-yellow-600 outline-none"
                  placeholder="Ej: María García"
                />
              </div>

              {/* Dropdown Tema Legal (custom) */}
              <div className="flex flex-col text-left mb-4 relative">
                <label className="mb-1 text-gray-300">Área legal</label>

                <div
                  className="bg-slate-100 text-black border border-slate-300 rounded-md p-3 cursor-pointer select-none"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {tema || "Seleccionar..."}
                </div>

                {/* Menu desplegable */}
                {dropdownOpen && (
                  <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-300 rounded-md shadow-xl z-50 max-h-60 overflow-y-auto">
                    {areasLegales.map((area) => (
                      <div
                        key={area}
                        className="p-3 hover:bg-slate-200 cursor-pointer text-black"
                        onClick={() => {
                          setTema(area);
                          setDropdownOpen(false);
                        }}
                      >
                        {area}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Campo dinámico si eligen "Otro" */}
              {tema === "Otro (Especificar)" && (
                <div className="flex flex-col text-left mb-4">
                  <label className="mb-1 text-gray-300">
                    Especificar el tema
                  </label>
                  <input
                    type="text"
                    required
                    onChange={(e) => setTema(e.target.value)}
                    className="p-3 rounded-md bg-slate-100 text-black border border-slate-300 focus:border-yellow-600 outline-none"
                    placeholder="Ej: Amparos, etc."
                  />
                </div>
              )}

              {/* Botón enviar */}
              <button
                type="submit"
                className="w-full bg-yellow-600 hover:bg-yellow-700 py-3 rounded-md text-lg font-semibold transition-all mt-2"
              >
                Enviar consulta por WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
