"use client";

import { useEffect, useState } from "react";

const stats = [
  {
    number: 27,
    suffix: "+",
    label: "Yıllık Deneyim",
  },
  {
    number: 150,
    suffix: "+",
    label: "Tamamlanan Proje",
  },
  {
    number: 40,
    suffix: "+",
    label: "Kurumsal Referans",
  },
  {
    number: 250,
    suffix: "+",
    label: "Uzman Personel",
  },
];

function Counter({
  end,
  suffix,
}: {
  end: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;

    const duration = 1800;
    const stepTime = 20;
    const increment = end / (duration / stepTime);

    const timer = setInterval(() => {
      current += increment;

      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export default function Stats() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-7xl px-8">

        {/* Başlık */}

        <div className="mb-16 text-center">

          <p className="text-sm font-semibold uppercase tracking-[6px] text-orange-500">
            TEG YAPI
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Rakamlarla
            <span className="block text-orange-500">
              Başarı Hikayemiz
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            1998 yılından bu yana tamamladığımız projeler ve kazandığımız
            deneyimle Türkiye'nin önemli altyapı ve üstyapı projelerinde
            güvenilir çözüm ortağı olmaya devam ediyoruz.
          </p>

        </div>

        {/* Kartlar */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => (
            <div
              key={item.label}
              className="group rounded-3xl border border-slate-800 bg-slate-950 p-10 text-center transition-all duration-500 hover:-translate-y-3 hover:border-orange-500 hover:shadow-[0_20px_60px_rgba(249,115,22,0.18)]"
            >
              <h3 className="text-6xl font-black text-orange-500 transition-transform duration-300 group-hover:scale-110">
                <Counter
                  end={item.number}
                  suffix={item.suffix}
                />
              </h3>

              <div className="mx-auto my-6 h-1 w-12 rounded-full bg-orange-500" />

              <p className="text-lg text-slate-300">
                {item.label}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}