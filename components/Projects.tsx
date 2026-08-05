"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Marmaray Projesi",
    location: "İstanbul",
    year: "2014",
    image: "/images/2014-MARMARAY/1.jpg",
    description:
      "Marmaray kapsamında betonarme ve altyapı uygulamalarında görev alınmıştır.",
  },
  {
    title: "Betonarme İmalatları",
    location: "İstanbul",
    year: "2014",
    image: "/images/2014-MARMARAY/IMG_0135.JPG",
    description:
      "Yüksek dayanımlı betonarme sistemlerinin saha uygulamaları gerçekleştirilmiştir.",
  },
  {
    title: "Şantiye Uygulamaları",
    location: "İstanbul",
    year: "2014",
    image: "/images/2014-MARMARAY/IMG_0137.JPG",
    description:
      "Altyapı ve üstyapı projelerinde mühendislik ve uygulama süreçleri yürütülmüştür.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 py-28"
    >
      <div className="mx-auto max-w-7xl px-8">

        {/* Başlık */}

        <div className="mb-20 text-center">

          <p className="text-sm uppercase tracking-[6px] text-orange-500 font-semibold">
            PORTFÖY
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Tamamlanan
            <span className="block text-orange-500">
              Projelerimiz
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl leading-8 text-slate-400">
            1998 yılından bu yana ulaştırma, altyapı, betonarme ve endüstriyel
            yapı projelerinde güvenilir çözüm ortağı olarak hizmet veriyoruz.
          </p>

        </div>

        {/* Kartlar */}

        <div className="grid gap-10 lg:grid-cols-3">

          {projects.map((project) => (

            <div
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition duration-500 hover:-translate-y-3 hover:border-orange-500 hover:shadow-[0_25px_70px_rgba(249,115,22,.20)]"
            >

              {/* Fotoğraf */}

              <div className="relative h-[280px] overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Yıl */}

                <div className="absolute left-5 top-5 rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white">
                  {project.year}
                </div>

                {/* Konum */}

                <div className="absolute bottom-5 left-5 rounded-full bg-black/60 px-4 py-2 text-sm backdrop-blur">
                  📍 {project.location}
                </div>

              </div>

              {/* İçerik */}

              <div className="p-8">

                <h3 className="text-3xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-400">
                  {project.description}
                </p>

                <button className="mt-8 flex items-center gap-2 font-semibold text-orange-500 transition-all duration-300 group-hover:gap-4">

                  Projeyi İncele

                  <ArrowRight size={20} />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}