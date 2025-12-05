"use client";

import ScrambledText from "@/components/ScrambledText";

export default function Services() {
  const services = [
    { title: "Diseño UI/UX", desc: "Interfaces limpias y enfocadas en la experiencia." },
    { title: "Desarrollo Frontend", desc: "SPAs y PWAs con React y Next.js." },
    { title: "Integraciones", desc: "APIs, despliegue y mantenimiento." },
  ];

  return (
    <section className="w-full min-h-screen flex items-center bg-black text-white px-8 md:px-16">
      <div className="w-full max-w-6xl mx-auto py-24">
        <div className="text-center mb-8">
          <ScrambledText className="!text-6xl md:!text-8xl !font-extrabold" radius={80} duration={1} speed={0.5}>
            Servicios
          </ScrambledText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="p-6 border rounded-lg bg-gray-900">
              <h3 className="font-semibold text-lg">{s.title}</h3>
              <p className="text-sm mt-2 text-gray-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}




                            