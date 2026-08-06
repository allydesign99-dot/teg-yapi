"use client";

import Image from "next/image";

const partners = [
  { name: "ALSİM ALARKO", logo: "/logos/partners/alarko.svg" },
  { name: "CENGİZ İNŞAAT", logo: "/logos/partners/cengiz.svg" },
  { name: "ESTA İNŞAAT", logo: "/logos/partners/esta.svg" },
  { name: "MAKYOL", logo: "/logos/partners/makyol.svg" },
  { name: "ARKAS LOJİSTİK", logo: "/logos/partners/arkas.svg" },
  { name: "OHL / OHLA GROUP", logo: "/logos/partners/ohl.svg" },
  { name: "YAPI MERKEZİ", logo: "/logos/partners/yapi-merkezi.svg" },
  { name: "KOLİN İNŞAAT", logo: "/logos/partners/kolin.svg" },
];

export default function Partners() {
  const marqueePartners = [...partners, ...partners, ...partners];

  return (
    <section
      id="references"
      className="relative isolate overflow-hidden bg-slate-950 py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('https://images.pexels.com/photos/35155685/pexels-photo-35155685/free-photo-of-santiyede-modern-celik-iskele.jpeg?auto=compress&cs=tinysrgb&w=1600')" }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-slate-950/90" />
      <div className="relative mx-auto max-w-7xl px-8">
        <div className="mb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[6px] text-orange-500">
            İŞ ORTAKLARIMIZ
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Güven Duyan
            <span className="block text-orange-500">
              Markalar & Referanslar
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-400">
            Yıllar boyunca Türkiye&apos;nin ve dünyanın önde gelen lider inşaat ve altyapı
            firmalarıyla birçok başarılı projeye imza attık.
          </p>
        </div>

        {/* Kayan Logo Slider */}
        <div className="relative overflow-hidden py-4">
          {/* Sol & Sağ Fade Gradients */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-slate-950 to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-slate-950 to-transparent" />

          <div className="flex w-max animate-marquee gap-8 items-center">
            {marqueePartners.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/90 px-8 py-5 transition-all duration-300 hover:border-orange-500 hover:scale-105 hover:shadow-[0_10px_30px_rgba(249,115,22,0.15)] group"
              >
                <div className="relative h-12 w-48 flex items-center justify-center">
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={180}
                    height={50}
                    className="h-10 w-auto object-contain transition-opacity duration-300 group-hover:brightness-110"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
