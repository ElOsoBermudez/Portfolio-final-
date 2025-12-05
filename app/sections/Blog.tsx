"use client";

import ScrambledText from "@/components/ScrambledText";

export default function Blog() {
  const posts = [
    {
      title: "Cómo optimizar tu app Next.js",
      date: "2025-01-15",
      excerpt: "Técnicas prácticas para mejorar rendimiento y TTFB en Next.js.",
    },
    {
      title: "Microinteracciones con GSAP",
      date: "2025-02-02",
      excerpt: "Pequeñas animaciones que mejoran la experiencia del usuario.",
    },
    {
      title: "TypeScript para equipos",
      date: "2024-12-10",
      excerpt: "Consejos para escalar tipos y mantener la productividad.",
    },
  ];

  return (
    <section className="w-full bg-gray-50 text-black px-8 md:px-16 py-24">
      <div className="w-full max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <ScrambledText className="!text-6xl md:!text-8xl !font-extrabold" radius={80} duration={1} speed={0.5}>
            Blog
          </ScrambledText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <article key={i} className="p-6 border rounded-lg bg-white">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{p.date}</p>
              <p className="mt-3 text-gray-700 text-sm">{p.excerpt}</p>

              <div className="mt-4">
                <button className="text-sm text-black underline">Leer más</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
