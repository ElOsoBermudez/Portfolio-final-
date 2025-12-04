"use client";

import ScrambledText from "@/components/ScrambledText";
import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen flex items-center bg-black text-white px-8 md:px-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl mx-auto">
        
        {/* IZQUIERDA: imagen (aquí puedes añadir tu imagen en `public/images/`) */}
        <div className="flex items-center justify-center">
          <div className="w-64 h-64 bg-gray-800 rounded-xl overflow-hidden flex items-center justify-center">
            <span className="text-gray-400">Tu imagen aquí</span>
          </div>
        </div>

        {/* DERECHA: título + texto */}
        <div className="flex flex-col justify-center text-right">
          <div ref={titleRef}>
            <ScrambledText
              className="text-6xl md:text-8xl font-extrabold tracking-tight"
              radius={100}
              duration={1.2}
              speed={0.5}
              scrambleChars=".:"
            >
              About Me
            </ScrambledText>
          </div>

          <ScrambledText className="mt-6 text-lg opacity-80 leading-relaxed">
            Soy un desarrollador web enfocado en crear experiencias digitales
            modernas, fluidas y cuidadosamente animadas. Trabajo con React,
            Next.js y GSAP para construir interfaces visuales dinámicas
            centradas en detalle y rendimiento.
          </ScrambledText>
        </div>

      </div>
    </section>
  );
}
