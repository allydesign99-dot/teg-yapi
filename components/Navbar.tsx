"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-slate-950/95 shadow-2xl backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-8 transition-all duration-500 ${
          scrolled ? "h-20" : "h-24"
        }`}
      >
        {/* Logo */}
        <a href="/" className="group">
          <Image
            src="/logos/teg-logo-beyaz.png"
            alt="TEG Yapı"
            width={190}
            height={50}
            priority
            className="h-16 w-auto transition duration-300 group-hover:scale-105"
          />
        </a>

        {/* Menü */}
        <nav className="hidden items-center gap-10 md:flex">

          <a
            href="#"
            className="relative text-sm font-semibold text-white transition hover:text-orange-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-orange-500 after:transition-all hover:after:w-full"
          >
            Anasayfa
          </a>

          <a
            href="#about"
            className="relative text-sm font-semibold text-white transition hover:text-orange-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-orange-500 after:transition-all hover:after:w-full"
          >
            Kurumsal
          </a>

          <a
            href="#projects"
            className="relative text-sm font-semibold text-white transition hover:text-orange-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-orange-500 after:transition-all hover:after:w-full"
          >
            Projeler
          </a>

          <a
            href="#references"
            className="relative text-sm font-semibold text-white transition hover:text-orange-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-orange-500 after:transition-all hover:after:w-full"
          >
            Referanslar
          </a>

          <a
            href="#contact"
            className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-xl"
          >
            Teklif Al
          </a>

        </nav>
      </div>
    </header>
  );
}