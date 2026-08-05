import { notFound } from "next/navigation";
import Image from "next/image";
import {
  Calendar,
  Building2,
  MapPin,
  Hammer,
} from "lucide-react";

import { projects } from "@/data/projects";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="bg-slate-950 text-white">

      {/* HERO */}

      <section className="relative h-[75vh] overflow-hidden">

        <Image
          src={project.cover}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute bottom-20 left-1/2 w-full max-w-7xl -translate-x-1/2 px-8">

          <p className="uppercase tracking-[6px] text-orange-500">
            {project.year}
          </p>

          <h1 className="mt-5 text-5xl font-black md:text-7xl">
            {project.title}
          </h1>

        </div>

      </section>

      {/* İÇERİK */}

      <section className="mx-auto grid max-w-7xl gap-20 px-8 py-24 lg:grid-cols-3">

        <div className="lg:col-span-2">

          <h2 className="mb-8 text-4xl font-bold">
            Proje Hakkında
          </h2>

          <p className="leading-9 text-slate-300">
            {project.description}
          </p>

          <h3 className="mb-8 mt-16 text-3xl font-bold">
            Kullanılan Hizmetler
          </h3>

          <div className="grid gap-4 md:grid-cols-2">

            {project.services.map((service) => (

              <div
                key={service}
                className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-5"
              >
                <Hammer
                  size={18}
                  className="text-orange-500"
                />

                <span>{service}</span>

              </div>

            ))}

          </div>

        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

          <h3 className="mb-8 text-2xl font-bold">
            Proje Bilgileri
          </h3>

          <div className="space-y-8">

            <div className="flex items-center gap-4">
              <Calendar className="text-orange-500" />
              <div>
                <p className="text-sm text-slate-500">
                  Yıl
                </p>
                <p>{project.year}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Building2 className="text-orange-500" />
              <div>
                <p className="text-sm text-slate-500">
                  İşveren
                </p>
                <p>{project.employer}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-orange-500" />
              <div>
                <p className="text-sm text-slate-500">
                  Lokasyon
                </p>
                <p>{project.location}</p>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* GALERİ */}

      <section className="mx-auto max-w-7xl px-8 pb-28">

        <h2 className="mb-10 text-4xl font-bold">
          Proje Galerisi
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {project.gallery.map((image, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-3xl"
            >

              <Image
                src={image}
                alt={`${project.title} ${index + 1}`}
                width={800}
                height={600}
                className="h-[260px] w-full object-cover transition duration-700 group-hover:scale-110"
              />

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}