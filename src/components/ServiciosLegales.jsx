import React from "react";
import { motion } from "framer-motion";
import {
  Landmark,
  HeartCrack,
  Handshake,
  ScrollText,
  Users,
  HardHat,
} from "lucide-react";

const servicios = [
  { nombre: "Jubilaciones", icon: <Landmark size={38} /> },
  { nombre: "Divorcios", icon: <HeartCrack size={38} /> },
  { nombre: "Indemnizaciones", icon: <Handshake size={38} /> },
  { nombre: "Sucesiones", icon: <ScrollText size={38} /> },
  { nombre: "Derechos de familia", icon: <Users size={38} /> },
  { nombre: "Accidentes laborales", icon: <HardHat size={38} /> },
];

export default function ServiciosLegales() {
  return (
    <section className="py-20 bg-gray-100 px-6">
      <h2 className="text-3xl md:text-4xl font-serif text-center font-bold mb-12">
        Nuestros Servicios
      </h2>

      <div className="max-w-5xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-10">
        {servicios.map((s, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center text-center p-8 rounded-xl bg-white shadow-lg cursor-pointer transition-all hover:-translate-y-2 hover:shadow-2xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="text-yellow-600 mb-3">{s.icon}</div>

            <p className="text-lg font-semibold text-gray-800">{s.nombre}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
