"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Building2,
  ArrowUpRight,
} from "lucide-react";
import { projects } from "@/data/projects";

const categories = [
  "Tümü",
  "Betonarme Yapı İşleri",
  "Konut & Lüks Yaşam",
  "Ticari Yapı İşleri",
  "Restorasyon & Lüks Yapı",
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("Tümü");

  const filteredProjects =
    selectedCategory === "Tümü"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="bg-slate-950 py-28">
      <div className="mx-auto max-w-7xl px-8">
        {/* Başlık */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[6px] text-orange-500">
            PORTFÖY
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Tamamlanan
            <span className="block text-orange-500">
              Projelerimiz
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-400">
            1998 yılından bu yana ulaştırma, altyapı, betonarme ve endüstriyel
            yapı projelerinde güvenilir çözüm ortağı olarak hizmet veriyoruz.
          </p>
        </div>

        {/* Kategori Filtre Butonları */}
        <div className="mb-16 flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                  : "border border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Kartlar */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group"
            >
              <article className="h-full flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition duration-500 hover:-translate-y-3 hover:border-orange-500 hover:shadow-[0_25px_70px_rgba(249,115,22,.20)]">
                {/* Fotoğraf */}
                <div className="relative h-[280px] overflow-hidden">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-black/20 to-transparent transition duration-500 group-hover:from-black/80" />

                  {/* Yıl */}
                  <div className="absolute left-5 top-5 rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white">
                    {project.year}
                  </div>

                  {/* Kategori */}
                  <div className="absolute left-5 top-20 rounded-full border border-orange-500/30 bg-slate-950/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-orange-400 backdrop-blur">
                    {project.category}
                  </div>

                  {/* Konum */}
                  <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-sm text-white backdrop-blur">
                    <MapPin size={14} />
                    <span>{project.location}</span>
                  </div>
                </div>

                {/* İçerik */}
                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-2xl font-bold text-white line-clamp-1">
                      {project.title}
                    </h3>

                    <div className="mt-3 flex items-center gap-2 text-sm text-orange-400">
                      <Building2 size={16} />
                      <span>{project.employer}</span>
                    </div>

                    <p className="mt-4 leading-7 text-slate-400 line-clamp-3 text-sm">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-6">
                    <span className="font-semibold text-orange-400">
                      Projeyi İncele
                    </span>

                    <div className="rounded-full bg-orange-500 p-3 transition duration-300 group-hover:rotate-45">
                      <ArrowUpRight
                        size={18}
                        className="text-white"
                      />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}