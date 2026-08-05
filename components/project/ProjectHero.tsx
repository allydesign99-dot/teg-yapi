import Image from "next/image";
import { Project } from "@/types/project";

type Props = {
  project: Project;
};

export default function ProjectHero({ project }: Props) {
  return (
    <section className="relative h-[75vh] overflow-hidden">

      <Image
        src={project.cover}
        alt={project.title}
        fill
        priority
        className="object-cover transition duration-[4000ms] hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-black/50 to-black/20" />

      <div className="absolute bottom-20 left-1/2 w-full max-w-7xl -translate-x-1/2 px-8">

        <p className="uppercase tracking-[6px] text-orange-500">
          {project.year}
        </p>

        <h1 className="mt-5 max-w-4xl text-5xl font-black md:text-7xl">
          {project.title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          {project.description}
        </p>

      </div>

    </section>
  );
}