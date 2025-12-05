"use client";

import ScrambledText from "@/components/ScrambledText";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <ScrambledText className="text-3xl md:text-4xl font-bold">Johan</ScrambledText>
          <p className="text-sm text-gray-300">Desarrollador Web · React · Next.js</p>
        </div>

        <div className="flex gap-4">
          <a className="text-sm text-gray-300" href="#">GitHub</a>
          <a className="text-sm text-gray-300" href="#">LinkedIn</a>
          <a className="text-sm text-gray-300" href="#">Twitter</a>
        </div>

        <div className="text-sm text-gray-400">© {new Date().getFullYear()} Johan. Todos los derechos reservados.</div>
      </div>
    </footer>
  );
}
