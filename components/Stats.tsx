"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { number: 27, suffix: "+", label: "Yıllık Deneyim" },
  { number: 150, suffix: "+", label: "Tamamlanan Proje" },
  { number: 40, suffix: "+", label: "Kurumsal Referans" },
  { number: 250, suffix: "+", label: "Uzman Personel" },
];

function Counter({ end, suffix, active }: { end: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setCount(end));
      return () => cancelAnimationFrame(frame);
    }

    const startTime = performance.now();
    const duration = 1400;
    let frame = 0;

    const update = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(end * easedProgress));
      if (progress < 1) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [active, end]);

  return <>{count}{suffix}</>;
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-slate-900 py-24" aria-labelledby="stats-heading">
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[6px] text-orange-500">TEG YAPI</p>
          <h2 id="stats-heading" className="mt-4 text-5xl font-black text-white">
            Rakamlarla <span className="block text-orange-500">Başarı Hikayemiz</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            1998 yılından bu yana tamamladığımız projeler ve kazandığımız deneyimle Türkiye&apos;nin önemli altyapı ve üstyapı projelerinde güvenilir çözüm ortağı olmaya devam ediyoruz.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <article
              key={item.label}
              className="group rounded-3xl border border-slate-800 bg-slate-950 p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-orange-500 hover:shadow-[0_20px_60px_rgba(249,115,22,0.18)] motion-reduce:transform-none"
            >
              <h3 className="text-6xl font-black text-orange-500 transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
                <Counter end={item.number} suffix={item.suffix} active={isVisible} />
              </h3>
              <div className="mx-auto my-6 h-1 w-12 rounded-full bg-orange-500" />
              <p className="text-lg text-slate-300">{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
