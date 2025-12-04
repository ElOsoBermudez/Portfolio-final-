"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

// Components
import DotGrid from "@/components/DotGrid";
import ScrambledText from "@/components/ScrambledText";

export default function Hero() {
  const containerRef = useRef(null);
  const titleWrapperRef = useRef(null);
  const subtitleRef = useRef(null);
  const floatingRef1 = useRef(null);
  const floatingRef2 = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleWrapperRef.current, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power3.out",
      });

      gsap.from(subtitleRef.current, {
        opacity: 0,
        y: 20,
        delay: 0.2,
        duration: 1,
        ease: "power3.out",
      });

      gsap.to(floatingRef1.current, {
        y: -20,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut",
      });

      gsap.to(floatingRef2.current, {
        y: 20,
        repeat: -1,
        yoyo: true,
        duration: 2.5,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* DotGrid al fondo exactamente como antes */}
      <DotGrid
        dotSize={10}
        gap={15}
        baseColor="#271e37"
        activeColor="#5227FF"
        proximity={120}
        shockRadius={250}
        shockStrength={5}
        resistance={750}
        returnDuration={1.5}
        className="absolute inset-0 -z-10"
      />

      {/* Background overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e14] to-black opacity-95 -z-20" />

      {/* Floating decorative SVGs (inline so they don't require external files) */}
      <div ref={floatingRef1} className="absolute top-20 left-10 opacity-40">
        <svg width="130" height="130" viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <rect width="100%" height="100%" rx="16" fill="#1f1b2e" />
          <rect x="12" y="40" width="236" height="180" rx="8" fill="#2b2540" />
          <circle cx="36" cy="20" r="6" fill="#5227FF" />
          <circle cx="56" cy="20" r="6" fill="#9b8cff" opacity="0.8" />
        </svg>
      </div>

      <div ref={floatingRef2} className="absolute bottom-20 right-10 opacity-40">
        <svg width="110" height="110" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <rect width="100%" height="100%" rx="12" fill="#121018" />
          <path d="M30 30h100l60 60v80H30z" fill="#201b2d" />
        </svg>
      </div>

      {/* TITLE */}
{/* CONTENIDO CENTRADO */}
<div className="absolute inset-0 flex flex-col items-center justify-center z-10">
  {/* TITLE */}
  <div ref={titleWrapperRef}>
    <ScrambledText
      className="text-6xl md:text-8xl font-extrabold tracking-tight text-center"
      radius={100}
      duration={1.2}
      speed={0.5}
      scrambleChars=".:"
    >
      Oso&apos;s Corp
    </ScrambledText>
  </div>

  {/* SUBTITLE */}
  <p
    ref={subtitleRef}
    className="mt-4 text-lg md:text-2xl text-neutral-300 text-center"
  >
    <ScrambledText
    radius={100}
    duration={1.2}
    speed={0.5}
    scrambleChars=".:"
    >
    Animaciones con GSAP prueba
    </ScrambledText>

  </p>
</div>

    </section>
  );
}
