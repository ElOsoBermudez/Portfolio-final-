"use client";

import ScrambledText from "@/components/ScrambledText";

export default function Contact() {
  return (
    <section className="w-full min-h-screen flex items-center bg-white text-black px-8 md:px-16">
      <div className="w-full max-w-4xl mx-auto py-24 text-center">
        <div className="text-center mb-4">
          <ScrambledText className="!text-6xl md:!text-8xl !font-extrabold" radius={80} duration={1} speed={0.5}>
            Contacto
          </ScrambledText>
        </div>
        <p className="text-gray-700 mb-6">Aquí puedes poner tus redes sociales y tu número de teléfono.</p>

        <div className="max-w-md mx-auto space-y-4">
          <div className="flex flex-col items-center gap-2">
            <strong className="text-lg">Redes sociales</strong>
            <div className="flex gap-4">
              <a href="#" className="text-blue-600">GitHub</a>
              <a href="#" className="text-blue-600">LinkedIn</a>
              <a href="#" className="text-blue-600">Twitter</a>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <strong className="text-lg">Teléfono</strong>
            <a href="tel:+34123456789" className="text-gray-800">+34 123 456 789</a>
          </div>
        </div>
      </div>
    </section>
  );
}
