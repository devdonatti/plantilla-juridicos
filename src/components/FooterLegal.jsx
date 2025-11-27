import React from "react";

export default function FooterLegal() {
  return (
    <footer className="bg-[#0d0d0d] text-white py-6 px-6 text-center mt-auto">
      <p className="text-gray-400 mb-2">© 2025 Estudio Jurídico</p>
      <p className="text-gray-400 mb-2">Todos los derechos reservados</p>
      <p className="text-gray-400">
        Desarrollado por{" "}
        <strong>
          <a
            href="https://www.mdev.com.ar"
            target="_blank"
            rel="noreferrer noopener"
            className="underline hover:text-white transition"
          >
            MDev
          </a>
        </strong>
      </p>
    </footer>
  );
}
