"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LenisProvider() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      lerp: 0.1, // 🔥 reemplaza a "smooth"
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    // 🔥 Actualiza ScrollTrigger en cada scroll de Lenis
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // 🔥 Vinculamos Lenis con GSAP Ticker (lo más estable)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Clean-up para evitar memory leaks
    return () => {
      gsap.ticker.remove(() => {});
      lenis.destroy();
    };
  }, []);

  return null;
}
