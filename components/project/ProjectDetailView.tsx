"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Building2,
  MapPin,
  Hammer,
  ArrowLeft,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import { Project } from "@/types/project";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";

type Props = {
  project: Project;
  prevProject?: Project;
  nextProject?: Project;
};

export default function ProjectDetailView({
  project,
  prevProject,
  nextProject,
}: Props) {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null
  );
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const showNextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(
        (selectedImageIndex + 1) % project.gallery.length
      );
    }
  };

  const showPrevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(
        (selectedImageIndex - 1 + project.gallery.length) %
          project.gallery.length
      );
    }
  };

  return (
    <main className="bg-slate-950 text-white min-h-screen">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* HERO */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden pt-24">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-black/40" />

        <div className="absolute bottom-16 left-1/2 w-full max-w-7xl -translate-x-1/2 px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-5 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-orange-500 hover:border-orange-500 text-white mb-6"
          >
            <ArrowLeft size={16} />
            <span>Tüm Projelere Dön</span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="rounded-full bg-orange-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              {project.year}
            </span>
            <span className="rounded-full border border-orange-500/40 bg-slate-900/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400 backdrop-blur">
              {project.category}
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-black md:text-6xl lg:text-7xl">
            {project.title}
          </h1>
        </div>
      </section>

      {/* İÇERİK & PROJE BİLGİLERİ */}
      <section className="mx-auto grid max-w-7xl gap-16 px-8 py-20 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
            Proje Hakkında
          </h2>

          <p className="leading-9 text-slate-300 text-lg">
            {project.description}
          </p>

          <h3 className="mb-6 mt-14 text-2xl font-bold text-white">
            Sağlanan Hizmetler & Kapsam
          </h3>

          <div className="grid gap-4 md:grid-cols-2">
            {project.services.map((service) => (
              <div
                key={service}
                className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-orange-500/50"
              >
                <div className="rounded-xl bg-orange-500/10 p-3 text-orange-500">
                  <Hammer size={20} />
                </div>
                <span className="font-semibold text-slate-200">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bilgi Kartı */}
        <div className="h-fit rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-xl backdrop-blur">
          <h3 className="mb-6 text-2xl font-bold text-white border-b border-slate-800 pb-4">
            Proje Detayları
          </h3>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-orange-500/10 p-3 text-orange-500">
                <Calendar size={22} />
              </div>
              <div>
                <p className="text-xs uppercase font-semibold text-slate-500">
                  Tamamlanma Yılı
                </p>
                <p className="text-lg font-bold text-white">{project.year}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-orange-500/10 p-3 text-orange-500">
                <Building2 size={22} />
              </div>
              <div>
                <p className="text-xs uppercase font-semibold text-slate-500">
                  İşveren / Proje Sahibi
                </p>
                <p className="text-lg font-bold text-white">{project.employer}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-orange-500/10 p-3 text-orange-500">
                <MapPin size={22} />
              </div>
              <div>
                <p className="text-xs uppercase font-semibold text-slate-500">
                  Lokasyon
                </p>
                <p className="text-lg font-bold text-white">{project.location}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsContactOpen(true)}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-4 font-semibold text-white transition hover:bg-orange-600 cursor-pointer"
          >
            Benzer Proje İçin Teklif Al
          </button>
        </div>
      </section>

      {/* GALERİ */}
      <section className="mx-auto max-w-7xl px-8 pb-24">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[4px] text-orange-500">
              GÖRSEL ARŞİV
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
              Proje Galerisi
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Fotoğrafları büyütmek ve incelemek için üzerine tıklayabilirsiniz.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {project.gallery.map((image, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 h-[280px]"
            >
              <Image
                src={image}
                alt={`${project.title} Görsel ${index + 1}`}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-slate-950/40 opacity-0 transition duration-300 group-hover:opacity-100 flex items-center justify-center">
                <div className="rounded-full bg-orange-500 p-4 text-white shadow-lg">
                  <ZoomIn size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DİĞER PROJELER NAVİGASYON */}
      <section className="border-t border-slate-800 bg-slate-900/50 py-12">
        <div className="mx-auto flex max-w-7xl flex-col md:flex-row items-center justify-between gap-6 px-8">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="flex items-center gap-4 text-slate-300 hover:text-orange-400 transition group"
            >
              <div className="rounded-full border border-slate-700 bg-slate-800 p-3 group-hover:border-orange-500">
                <ArrowLeft size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase">Önceki Proje</p>
                <p className="font-bold text-lg text-white group-hover:text-orange-400">
                  {prevProject.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="flex items-center gap-4 text-slate-300 hover:text-orange-400 transition group text-right ml-auto"
            >
              <div>
                <p className="text-xs text-slate-500 uppercase">Sonraki Proje</p>
                <p className="font-bold text-lg text-white group-hover:text-orange-400">
                  {nextProject.title}
                </p>
              </div>
              <div className="rounded-full border border-slate-700 bg-slate-800 p-3 group-hover:border-orange-500">
                <ArrowRight size={20} />
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      <Footer />

      {/* LIGHTBOX MODAL */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md">
          <button
            onClick={closeLightbox}
            className="absolute right-6 top-6 rounded-full bg-slate-800/80 p-3 text-white transition hover:bg-orange-500 z-10"
          >
            <X size={24} />
          </button>

          <button
            onClick={showPrevImage}
            className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-slate-800/80 p-4 text-white transition hover:bg-orange-500 z-10"
          >
            <ChevronLeft size={28} />
          </button>

          <div className="relative max-h-[85vh] max-w-[90vw] w-[1100px] h-[750px]">
            <Image
              src={project.gallery[selectedImageIndex]}
              alt={project.title}
              fill
              className="object-contain"
            />
          </div>

          <button
            onClick={showNextImage}
            className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-slate-800/80 p-4 text-white transition hover:bg-orange-500 z-10"
          >
            <ChevronRight size={28} />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/90 px-6 py-2 text-sm font-semibold text-white border border-slate-800">
            {selectedImageIndex + 1} / {project.gallery.length}
          </div>
        </div>
      )}

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </main>
  );
}
