"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  MoveUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Hero() {
  const slides = [
    {
      image: "/images/2014-MARMARAY/1.jpg",
      title: "Marmaray Projesi",
      location: "İstanbul",
    },
    {
      image: "/images/2014-MARMARAY/IMG_0131.JPG",
      title: "Betonarme İmalatı",
      location: "İstanbul",
    },
    {
      image: "/images/2014-MARMARAY/IMG_0135.JPG",
      title: "Şantiye Uygulaması",
      location: "İstanbul",
    },
    {
      image: "/images/2014-MARMARAY/IMG_0137.JPG",
      title: "Altyapı Çalışması",
      location: "İstanbul",
    },
    {
      image: "/images/2014-MARMARAY/IMG-20130717-00199.jpg",
      title: "Kalıp Sistemi",
      location: "İstanbul",
    },
    {
      image: "/images/2014-MARMARAY/IMG-20130825-00357.jpg",
      title: "Perde Beton",
      location: "İstanbul",
    },
    {
      image: "/images/2014-MARMARAY/IMG-20140426-00109.jpg",
      title: "Mühendislik Uygulaması",
      location: "İstanbul",
    },
    {
      image: "/images/2014-MARMARAY/IMG-20140704-00604.jpg",
      title: "Proje Teslim Süreci",
      location: "İstanbul",
    },
  ];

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
    const interval = setInterval(() => {
      nextImage();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen bg-slate-950 pt-28 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-8 lg:flex-row">

        {/* SOL TARAF */}

        <div className="flex-1 animate-fade-up">

          <p className="mb-5 uppercase tracking-[6px] text-orange-400">
            1998'DEN GÜNÜMÜZE
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            ALTYAPIDA
            <br />
            GÜVENİN
            <br />
            ADRESİ
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-9 text-gray-300">
            1998 yılından bu yana altyapı, betonarme ve
            endüstriyel yapı projelerinde güvenilir,
            kaliteli ve zamanında teslim edilen
            mühendislik çözümleri sunuyoruz.
          </p>

          <div className="mt-12 flex flex-wrap gap-5">

            <button className="flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-semibold transition hover:bg-orange-600">

              Projelerimiz

              <ArrowRight size={20} />

            </button>

            <button className="flex items-center gap-2 rounded-xl border border-white px-8 py-4 transition hover:bg-white hover:text-black">

              Teklif Al

              <MoveUpRight size={18} />

            </button>

          </div>

        </div>
                {/* SAĞ TARAF */}

        <div className="flex-1">

          <div className="relative overflow-hidden rounded-3xl shadow-2xl">

            {/* Fotoğraf */}

            <Image
              key={currentImage}
              src={slides[currentImage].image}
              alt={slides[currentImage].title}
              width={900}
              height={700}
              priority
              className="h-[560px] w-full object-cover animate-zoom transition duration-700"
            />

            {/* Koyu Gradient */}

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {/* Sol Ok */}

            <button
  onClick={prevImage}
  className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-3 backdrop-blur transition hover:bg-orange-500"
>
  <ChevronLeft size={24} />
</button>

            {/* Sağ Ok */}

            <button
  onClick={nextImage}
  className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-3 backdrop-blur transition hover:bg-orange-500"
>
  <ChevronRight size={24} />
</button>

            {/* Bilgi Kutusu */}

            <div className="absolute bottom-20 left-6 rounded-2xl border border-white/10 bg-black/50 px-6 py-4 shadow-2xl backdrop-blur-lg">

              <p className="text-xs uppercase tracking-[3px] text-orange-400">
                {slides[currentImage].location}
              </p>

              <h3 className="mt-1 text-2xl font-bold">
                {slides[currentImage].title}
              </h3>

              <p className="mt-1 text-sm text-gray-300">
                TEG Yapı
              </p>

            </div>

            {/* Sayaç */}

            <div className="absolute bottom-6 right-6 rounded-full bg-black/60 px-4 py-2 text-sm font-semibold backdrop-blur">

              {String(currentImage + 1).padStart(2, "0")}
              {" / "}
              {String(slides.length).padStart(2, "0")}

            </div>

            {/* Noktalar */}

            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-3">

              {slides.map((_, index) => (

                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`h-3 w-3 rounded-full transition-all duration-300 ${
                    currentImage === index
                      ? "scale-125 bg-orange-500"
                      : "bg-white/40 hover:bg-white"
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