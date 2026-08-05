import Image from "next/image";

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
            25 Yılı Aşan
            <br />
            Mühendislik Deneyimi
          </h2>

          <p className="mb-6 leading-8 text-gray-600">
            TEG Yapı, altyapı, betonarme ve endüstriyel yapı projelerinde
            kalite, güven ve mühendislik prensiplerini esas alarak
            faaliyet göstermektedir.
          </p>

          <p className="leading-8 text-gray-600">
            Metro projelerinden marinalara, otellerden konut projelerine
            kadar birçok büyük ölçekli projeyi başarıyla tamamlamıştır.
          </p>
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
