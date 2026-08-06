"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  MoveUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface HeroProps {
  onOpenContact?: () => void;
}

const slides = [
  {
    image: "/images/2014-MARMARAY/1.jpg",
    title: "Marmaray Projesi",
    location: "İstanbul",
  },
  {
    image: "/images/benesta acıbadem/IMG_3713.jpg",
    title: "Benesta Acıbadem Projesi",
    location: "İstanbul / Üsküdar",
  },
  {
    image: "/images/2018-sarıyer-kocataş/ABMI0653.JPG",
    title: "Six Senses Kocataş Mansions",
    location: "İstanbul / Sarıyer",
  },
  {
    image: "/images/ALARKO/IMG_2831.jpg",
    title: "Alarko Metro Depo Sahası",
    location: "İstanbul",
  },
  {
    image: "/images/2013-rings istanbul/20121211_094300.jpg",
    title: "Rings İstanbul Konutları",
    location: "İstanbul / Sancaktepe",
  },
  {
    image: "/images/2015-madenler iş merkezi/20150603_103504.jpg",
    title: "Madenler İş Merkezi",
    location: "İstanbul / Ümraniye",
  },
  {
    image: "/images/GÖL/WhatsApp Image 2023-03-20 at 22.45.34.jpeg",
    title: "Göl Evleri Lüks Villaları",
    location: "Sapanca / Sakarya",
  },
];

export default function Hero({ onOpenContact }: HeroProps) {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % slides.length);
  };

  const prevImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let interval: ReturnType<typeof setInterval> | undefined;

    const stop = () => {
      if (!interval) return;
      clearInterval(interval);
      interval = undefined;
    };

    const start = () => {
      if (reducedMotion.matches || document.hidden || interval) return;
      interval = setInterval(() => {
        setCurrentImage((current) => (current + 1) % slides.length);
      }, 5000);
    };

    const handleVisibility = () => (document.hidden ? stop() : start());
    const handleMotionPreference = () => (reducedMotion.matches ? stop() : start());

    start();
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", handleMotionPreference);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", handleMotionPreference);
    };
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen bg-slate-950 pt-28 pb-16 text-white overflow-hidden flex items-center">
      {/* 1. Arka Plan Şantiye/Altyapı Fotoğraf Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/2014-MARMARAY/IMG-20140426-00109.jpg"
          alt="TEG Yapı Altyapı Arka Plan"
          fill
          priority
          className="object-cover opacity-15 mix-blend-luminosity scale-105"
        />
        {/* Karartma Vignette Gradientleri */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-950/20 via-transparent to-transparent" />
      </div>

      {/* 2. Mimari Çizim / Izgara Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* 3. Hareketli Turuncu Işık Halesi (Glowing Orbs) */}
      <div className="pointer-events-none absolute -left-20 top-1/4 z-0 h-[450px] w-[450px] rounded-full bg-orange-600/20 blur-[130px] animate-float-glow" />
      <div className="pointer-events-none absolute right-10 bottom-1/4 z-0 h-[350px] w-[350px] rounded-full bg-amber-500/15 blur-[110px] animate-float-glow" style={{ animationDelay: "3s" }} />

      {/* İÇERİK KONTEYNERİ */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-16 px-8 lg:flex-row">

        {/* SOL TARAF */}
        <div className="flex-1 animate-fade-up">

          {/* Rozet */}
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-[4px] text-orange-400">
              1998&apos;DEN GÜNÜMÜZE • 27 YILLIK MÜHENDİSLİK
            </span>
          </div>

          <h1 className="text-5xl font-black leading-[1.1] md:text-7xl">
            ALTYAPIDA
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300 bg-clip-text text-transparent">
              GÜVENİN
            </span>
            <br />
            ADRESİ
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-9 text-slate-300">
            1998 yılından bu yana altyapı, metro, betonarme ve
            endüstriyel yapı projelerinde güvenilir,
            kaliteli ve zamanında teslim edilen yüksek mühendislik çözümleri sunuyoruz.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              onClick={scrollToProjects}
              className="flex items-center gap-3 rounded-xl bg-orange-500 px-8 py-4.5 font-bold text-white shadow-lg shadow-orange-500/30 transition hover:bg-orange-600 hover:shadow-orange-500/50 cursor-pointer"
            >
              Projelerimiz
              <ArrowRight size={20} />
            </button>

            <button
              onClick={() => onOpenContact?.()}
              className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900/80 px-8 py-4.5 font-bold text-white backdrop-blur transition hover:border-orange-500 hover:bg-slate-800 cursor-pointer"
            >
              Teklif Al
              <MoveUpRight size={18} />
            </button>
          </div>

          {/* Hizli İstatistik Özeti Pill */}
          <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-slate-800/80 pt-8 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white text-base">150+</span>
              <span>Tamamlanan Proje</span>
            </div>
            <div className="h-4 w-px bg-slate-800 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-orange-400 text-base">27+ Yıl</span>
              <span>Saha Deneyimi</span>
            </div>
            <div className="h-4 w-px bg-slate-800 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-white text-base">%100</span>
              <span>Zamanında Teslimat</span>
            </div>
          </div>

        </div>

        {/* SAĞ TARAF */}
        <div className="flex-1 w-full max-w-xl lg:max-w-none">
          <div className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/60 shadow-[0_25px_80px_rgba(0,0,0,0.8)] backdrop-blur-xl">

            {/* Fotoğraf */}
            <Image
              key={currentImage}
              src={slides[currentImage].image}
              alt={slides[currentImage].title}
              width={900}
              height={700}
              priority
              className="h-[520px] w-full object-cover animate-zoom transition duration-700"
            />

            {/* Koyu Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

            {/* Sol Ok */}
            <button
              type="button"
              aria-label="Önceki proje"
              onClick={prevImage}
              className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-950/60 p-3 text-white backdrop-blur-md transition hover:bg-orange-500 hover:border-orange-500 cursor-pointer"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Sağ Ok */}
            <button
              type="button"
              aria-label="Sonraki proje"
              onClick={nextImage}
              className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-950/60 p-3 text-white backdrop-blur-md transition hover:bg-orange-500 hover:border-orange-500 cursor-pointer"
            >
              <ChevronRight size={24} />
            </button>

            {/* Bilgi Kutusu */}
            <div className="absolute bottom-20 left-6 right-6 rounded-2xl border border-white/10 bg-slate-950/70 p-5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase font-bold tracking-[3px] text-orange-400">
                    {slides[currentImage].location}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {slides[currentImage].title}
                  </h3>
                </div>
                <span className="rounded-full bg-orange-500/20 border border-orange-500/40 px-3 py-1 text-xs font-bold text-orange-400">
                  TEG YAPI
                </span>
              </div>
            </div>

            {/* Sayaç */}
            <div className="absolute bottom-6 right-6 rounded-full border border-white/10 bg-slate-950/80 px-4 py-1.5 text-xs font-bold backdrop-blur-md text-slate-300">
              {String(currentImage + 1).padStart(2, "0")}
              {" / "}
              {String(slides.length).padStart(2, "0")}
            </div>

            {/* Noktalar */}
            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2.5">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`${slides[index].title} projesini göster`}
                  aria-current={currentImage === index ? "true" : undefined}
                  onClick={() => setCurrentImage(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentImage === index
                      ? "w-8 bg-orange-500"
                      : "w-2.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
