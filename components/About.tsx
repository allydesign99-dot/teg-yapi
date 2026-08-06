import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
   <section
  id="about"
  className="bg-white py-24"
>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 lg:grid-cols-2">

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-orange-500">
            Hakkımızda
          </p>

          <h2 className="mb-8 text-5xl font-bold text-slate-900">
            2015&apos;ten Bu Yana
            <br />
            Mühendislik Deneyimi
          </h2>

          <p className="mb-6 leading-8 text-gray-600">
            TEG Yapı; çevreye duyarlı, fen ve sanat kurallarına uygun üstyapı
            ve altyapı taahhüt hizmetleri sunar.
          </p>

          <p className="leading-8 text-gray-600">
            Metro istasyonlarından marinalara, otellerden konut projelerine
            uzanan referans portföyünde güvenilir saha uygulamaları gerçekleştirir.
          </p>
          <Link href="/hakkimizda" className="mt-8 inline-flex font-bold text-orange-600 transition hover:text-orange-700">TEG Yapı&apos;yı tanıyın →</Link>
        </div>

        <div>
          <Image
            src="/images/2014-MARMARAY/IMG_0137.JPG"
            alt="TEG Yapı"
            width={700}
            height={500}
            className="rounded-2xl shadow-xl object-cover"
          />
        </div>

      </div>
    </section>
  );
}
