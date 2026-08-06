import {
  Building2,
  HardHat,
  Factory,
  Construction,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      title: "Altyapı Projeleri",
      description:
        "Metro, tünel, yol, köprü ve altyapı projelerinde mühendislik odaklı uygulamalar.",
      icon: <Construction size={44} />,
    },
    {
      title: "Üstyapı",
      description:
        "Konut, ticari yapılar ve kamu projelerinde kaliteli taahhüt hizmetleri.",
      icon: <Building2 size={44} />,
    },
    {
      title: "Betonarme Yapılar",
      description:
        "Yüksek dayanımlı betonarme sistemleri ve profesyonel saha uygulamaları.",
      icon: <HardHat size={44} />,
    },
    {
      title: "Endüstriyel Yapılar",
      description:
        "Fabrika, depo ve lojistik tesislerinde anahtar teslim çözümler.",
      icon: <Factory size={44} />,
    },
  ];

  return (
    <section id="services" className="relative isolate overflow-hidden bg-slate-950 py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-25"
        style={{ backgroundImage: "url('https://images.pexels.com/photos/3525541/pexels-photo-3525541.jpeg?auto=compress&cs=tinysrgb&w=1600')" }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/95 via-slate-950/90 to-slate-950/95" />
      <div className="relative mx-auto max-w-7xl px-8">

        {/* Başlık */}
        <div className="mb-16 text-center">

          <p className="text-sm font-semibold uppercase tracking-[6px] text-orange-500">
            HİZMETLERİMİZ
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Güvenilir Mühendislik
            <span className="block text-orange-500">
              Çözümlerimiz
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            TEG Yapı olarak altyapı, üstyapı, betonarme ve endüstriyel yapılarda
            yüksek kalite standartlarıyla mühendislik hizmetleri sunuyoruz.
          </p>

        </div>

        {/* Kartlar */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-orange-500 hover:shadow-[0_20px_60px_rgba(249,115,22,0.18)] motion-reduce:transform-none"
            >
              {/* Turuncu Çizgi */}
              <div className="absolute left-0 top-0 h-1 w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" />

              {/* İkon */}
              <div className="mb-8 inline-flex rounded-2xl bg-orange-500/10 p-4 text-orange-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white">
                {service.icon}
              </div>

              {/* Başlık */}
              <h3 className="mb-4 text-2xl font-bold text-white">
                {service.title}
              </h3>

              {/* Açıklama */}
              <p className="leading-8 text-slate-400">
                {service.description}
              </p>

              {/* Link */}
              <Link href="/hizmetler" className="mt-8 flex items-center gap-2 font-semibold text-orange-400 transition-all duration-300 group-hover:gap-4 motion-reduce:transition-none">
                Detaylı İncele
                <ArrowRight size={18} />
              </Link>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
