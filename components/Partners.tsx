"use client";

const companies = [
  "ALSİM ALARKO",
  "CENGİZ İNŞAAT",
  "ESTA İNŞAAT",
  "MAKYOL",
  "ARKAS LOJİSTİK",
  "OHL",
  "YAPI MERKEZİ",
  "KOLİN",
];

export default function Partners() {
  return (
  <section
  id="references"
  className="overflow-hidden bg-slate-950 py-24"
>
      <div className="mx-auto max-w-7xl px-8">

        <div className="mb-16 text-center">

          <p className="text-sm font-semibold uppercase tracking-[6px] text-orange-500">
            İŞ ORTAKLARIMIZ
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            Güven Duyan
            <span className="block text-orange-500">
              Markalar
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-slate-400">
            Yıllar boyunca Türkiye'nin önde gelen firmalarıyla birçok başarılı
            projeye imza attık.
          </p>

        </div>

        <div className="relative overflow-hidden">

          <div className="flex w-max animate-marquee gap-8">

            {[...companies, ...companies].map((company, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-800 bg-slate-900 px-10 py-6 text-lg font-bold text-white transition hover:border-orange-500 hover:text-orange-400"
              >
                {company}
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}