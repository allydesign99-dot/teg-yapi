"use client";

import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

interface CTAProps {
  onOpenContact?: () => void;
}

export default function CTA({ onOpenContact }: CTAProps) {
  return (
    <section className="relative overflow-hidden py-32">

      {/* Arka Plan */}
      <Image
        src="/images/2014-MARMARAY/IMG-20140426-00109.jpg"
        alt="TEG Yapı"
        fill
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/85" />

      {/* Turuncu Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-8 text-center">

        <p className="uppercase tracking-[6px] text-orange-400">
          PROJENİZ İÇİN HAZIRIZ
        </p>

        <h2 className="mt-6 text-5xl font-black leading-tight text-white md:text-7xl">
          Bir Sonraki Projenizi
          <span className="block text-orange-500">
            Birlikte İnşa Edelim
          </span>
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-9 text-slate-300">
          1998 yılından bu yana altyapı, betonarme ve endüstriyel yapı
          projelerinde güvenilir mühendislik çözümleri sunuyoruz.
          Projeniz için deneyimli ekibimizle tanışın.
        </p>

        <div className="mt-14 flex flex-wrap justify-center gap-5">

          <button
            onClick={() => onOpenContact?.()}
            className="flex items-center gap-2 rounded-xl bg-orange-500 px-9 py-5 font-semibold text-white transition hover:bg-orange-600 cursor-pointer"
          >

            Teklif Al

            <ArrowRight size={20} />

          </button>

          <a
            href="tel:+902120000000"
            className="flex items-center gap-2 rounded-xl border border-white px-9 py-5 font-semibold text-white transition hover:bg-white hover:text-slate-900 cursor-pointer"
          >

            Bizi Arayın

            <Phone size={18} />

          </a>

        </div>

      </div>

    </section>
  );
}