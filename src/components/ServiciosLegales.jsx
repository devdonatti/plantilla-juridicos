import React from "react";
import { motion } from "framer-motion";

const servicios = [
  "Jubilaciones",
  "Divorcios",
  "Indemnizaciones",
  "Sucesiones",
  "Derechos de familia",
  "Accidentes laborales",
];

export default function ServiciosLegales() {
  return (
    <section className="py-20 bg-gray-100 px-6">
      <h2 className="text-3xl md:text-4xl font-serif text-center font-bold mb-12">
        Nuestros Servicios
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {servicios.map((s, i) => (
          <motion.div
            key={i}
            className="flex items-start gap-4 p-6 rounded-xl bg-gradient
 from-white to-gray-50 shadow-lg cursor-pointer transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <motion.span
              className="text-yellow-500 text-3xl mt-1"
              whileHover={{ scale: 1.3, rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              •
            </motion.span>
            <p className="text-lg font-medium">{s}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
