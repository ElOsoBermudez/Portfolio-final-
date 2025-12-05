"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface Props {
  children: React.ReactNode;
  delay?: number;
  x?: number;
  duration?: number;
}

export default function FadeLeft({
  children,
  delay = 0,
  x = -60,
  duration = 1,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    // Animación cuando aparece en pantalla
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(el, {
              opacity: 1,
              x: 0,
              duration,
              ease: "power3.out",
              delay,
            });

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
  }, [delay, duration, x]);

  return (
    <div
      ref={ref}
      style={{
        opacity: 0,
        transform: `translateX(${x}px)`,
      }}
    >
      {children}
    </div>
  );
}
