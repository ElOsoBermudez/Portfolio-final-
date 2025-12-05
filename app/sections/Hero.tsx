"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

import DotGrid from "@/components/DotGrid";
import ScrambledText from "@/components/ScrambledText";
import Header from "@/components/header";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const titleWrapperRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const floatingRef1 = useRef<HTMLDivElement | null>(null);
  const floatingRef2 = useRef<HTMLDivElement | null>(null);

  // Scroll suave al dar click
  const goToSection = () => {
    const section = document.getElementById("about");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (titleWrapperRef.current) {
        gsap.from(titleWrapperRef.current, {
          opacity: 0,
          y: 30,
          duration: 1.2,
          ease: "power3.out",
        });
      }

      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          opacity: 0,
          y: 20,
          delay: 0.2,
          duration: 1,
          ease: "power3.out",
        });
      }

      if (floatingRef1.current) {
        gsap.to(floatingRef1.current, {
          y: -20,
          repeat: -1,
          yoyo: true,
          duration: 3,
          ease: "sine.inOut",
        });
      }

      if (floatingRef2.current) {
        gsap.to(floatingRef2.current, {
          y: 20,
          repeat: -1,
          yoyo: true,
          duration: 2.5,
          ease: "sine.inOut",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* HEADER */}
      <Header />

      {/* DotGrid */}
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

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e14] to-black opacity-95 -z-20" />

      {/* Floating Decorations */}
      <div ref={floatingRef1} className="absolute top-20 left-10 opacity-40">
        <svg width="130" height="130" viewBox="0 0 260 260">
          <rect width="100%" height="100%" rx="16" fill="#1f1b2e" />
          <rect x="12" y="40" width="236" height="180" rx="8" fill="#2b2540" />
          <circle cx="36" cy="20" r="6" fill="#5227FF" />
          <circle cx="56" cy="20" r="6" fill="#9b8cff" opacity="0.8" />
        </svg>
      </div>

      <div ref={floatingRef2} className="absolute bottom-20 right-10 opacity-40">
        <svg width="110" height="110" viewBox="0 0 220 220">
          <rect width="100%" height="100%" rx="12" fill="#121018" />
          <path d="M30 30h100l60 60v80H30z" fill="#201b2d" />
        </svg>
      </div>

      {/* CENTER TITLE */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <div ref={titleWrapperRef}>
          <ScrambledText
              className="!text-6xl md:!text-8xl !font-extrabold tracking-tight text-center !text-white"

            radius={100}
            duration={1.2}
            speed={0.5}
            scrambleChars=".:"
          >
            Johan Carpio
          </ScrambledText>
        </div>

        <p
          ref={subtitleRef}
          className="mt-4 text-lg md:text-2xl text-neutral-300 text-center"
        >
          <ScrambledText radius={100} duration={1.2} speed={0.5}>
            Animaciones con GSAP prueba
          </ScrambledText>
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex gap-6">
          <button
            onClick={goToSection}
            className="px-8 py-3 bg-white text-black rounded-full font-semibold hover:bg-neutral-200 transition"
          >
            Get Started
          </button>

          <button className="px-8 py-3 bg-white/10 border border-white/20 text-white rounded-full font-semibold hover:bg-white/20 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
