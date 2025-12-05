"use client";

import ScrambledText from "@/components/ScrambledText";
import Image from "next/image";
import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import DotGrid from "@/components/DotGrid";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null); // NUEVO

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      /* --- Animación del título --- */
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      /* --- Animación del texto descriptivo --- */
      if (textRef.current) {
        const split = new SplitText(textRef.current, { type: "chars" });

        gsap.from(split.chars, {
          opacity: 0,
          y: 25,
          stagger: 0.02,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        });
      }

      /* --- Animación de la imagen --- */
      gsap.from(imageRef.current, {
        opacity: 0,
        scale: 0.7,
        y: 40,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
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
        
        {/* IZQUIERDA: Imagen animada */}
        <div className="flex items-center justify-center">
          <div
            ref={imageRef}
            className="w-64 h-64 md:w-80 md:h-80 bg-gray-800 rounded-xl overflow-hidden flex items-center justify-center shadow-xl"
          >
            <Image
              src="/images/osoA.png"
              alt="Imagen de oso"
              width={400}
              height={400}
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* DERECHA */}
        <div className="flex flex-col justify-center text-right">

          {/* Título */}
          <div ref={titleRef}>
            <ScrambledText
              className="scrambled-title font-extrabold tracking-tight"
              radius={100}
              duration={1.2}
              speed={0.5}
              scrambleChars=".:"
            >
              About Me
            </ScrambledText>
          </div>

          {/* Texto */}
          <p
            ref={textRef}
            className="mt-6 text-lg opacity-80 leading-relaxed"
          >
            Soy un desarrollador web enfocado en crear experiencias digitales
            modernas, fluidas y cuidadosamente animadas. Trabajo con React,
            Next.js y GSAP para construir interfaces visuales dinámicas
            centradas en detalle y rendimiento.
          </p>
        </div>

      </div>
    </section>
  );
}
