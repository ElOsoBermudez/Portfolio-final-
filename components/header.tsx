"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      // Bajando → ocultar
      if (current > lastScroll && current > 100) {
        setHidden(true);
      }
      // Subiendo → mostrar
      else {
        setHidden(false);
      }

      setLastScroll(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <header
      className={`
        fixed top-4 left-1/2 -translate-x-1/2 z-50 
        w-[90%] max-w-5xl transition-all duration-500
        ${hidden ? "-translate-y-20 opacity-0" : "opacity-100 translate-y-0"}
      `}
    >
      <nav className="flex items-center justify-between px-6 py-3 rounded-full backdrop-blur-xl bg-black/40 border border-white/10">
        
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-violet-500" />
          <span className="font-semibold text-white text-lg">@ElOsoBermudez</span>
        </div>

        {/* LINKS */}
        <ul className="flex items-center gap-8 text-white/80">
          <li className="hover:text-white transition cursor-pointer">Home</li>
          <li className="hover:text-white transition cursor-pointer">Docs</li>
        </ul>
      </nav>
    </header>
  );
}
