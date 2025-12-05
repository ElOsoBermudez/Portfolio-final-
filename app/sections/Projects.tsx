"use client";

import ScrambledText from "@/components/ScrambledText";
import FadeLeft from "@/components/FadeLeft";

export default function Projects() {
  return (
    <section className="w-full min-h-screen flex items-center bg-white text-black px-8 md:px-16">
      <div className="w-full max-w-6xl mx-auto py-24">

        {/* TÍTULO animado */}
        <FadeLeft>
          <div className="text-center mb-8">
            <ScrambledText
              className="!text-6xl md:!text-8xl !font-extrabold tracking-tight"
              radius={80}
              duration={1}
              speed={0.5}
            >
              Proyectos
            </ScrambledText>
          </div>
        </FadeLeft>

        {/* GRID animado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <FadeLeft key={i} delay={i * 0.2}>
              <article className="border rounded-xl overflow-hidden shadow-sm bg-white">
                <div className="w-full h-44 bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-500">
                    Imagen del proyecto {i + 1} (añade tu imagen en public/images/)
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-lg">Proyecto {i + 1}</h3>

                  <ScrambledText className="text-sm mt-2 text-gray-700">
                    Breve descripción del proyecto. Tecnologías: React, Next.js,
                    Tailwind. Enlace de demostración y repositorio.
                  </ScrambledText>

                  <div className="mt-4 flex gap-3">
                    <button className="px-3 py-1 bg-black text-white rounded">Demo</button>
                    <button className="px-3 py-1 border rounded">Repo</button>
                  </div>
                </div>
              </article>
            </FadeLeft>
          ))}
        </div>
      </div>
    </section>
  );
}
