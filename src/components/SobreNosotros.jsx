import React from "react";
import { motion } from "framer-motion";

export default function SobreNosotros() {
  return (
    <section className="py-20 bg-gray-50 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Texto */}
        <motion.div
          className=""
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Sobre el Estudio
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Somos un equipo de profesionales con sólida experiencia en derecho
            civil, laboral, previsional y de familia. Nos enfocamos en brindar
            un servicio transparente, ágil y respaldado por años de trayectoria.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Acompañamos a cada cliente con atención personalizada y soluciones
            legales efectivas.
          </p>
        </motion.div>

        {/* Imagen / caja */}
        <motion.div
          className="h-64 md:h-auto rounded-lg overflow-hidden"
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.03 }}
        >
          <img
            src="/avatar.jpg" // Pon la ruta relativa desde /public
            alt="Sobre nosotros"
            className="w-full h-full object-cover rounded-lg"
          />
        </motion.div>
      </div>
    </section>
  );
}
