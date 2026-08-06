import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  ChevronRight,
} from "lucide-react";
export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-14 px-8 py-20 md:grid-cols-2 lg:grid-cols-4">
        {/* Logo */}
        <div>
          <Image
            src="/logos/teg-logo-beyaz.png"
            alt="TEG Yapı"
            width={180}
            height={60}
            className="h-14 w-auto"
          />

          <p className="mt-6 leading-8 text-slate-400">
            1998 yılından bu yana altyapı, betonarme ve endüstriyel yapı
            projelerinde güvenilir mühendislik çözümleri sunuyoruz.
          </p>
        </div>

        {/* Menü */}
        <div>
          <h3 className="mb-6 text-xl font-bold">Kurumsal</h3>

          <ul className="space-y-4 text-slate-400">
            {[
              "Anasayfa",
              "Hakkımızda",
              "Projeler",
              "Referanslar",
              "İletişim",
            ].map((item) => (
              <li
                key={item}
                className="flex cursor-pointer items-center gap-2 transition hover:text-orange-400"
              >
                <ChevronRight size={16} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Hizmetler */}
        <div>
          <h3 className="mb-6 text-xl font-bold">Hizmetler</h3>

          <ul className="space-y-4 text-slate-400">
            {[
              "Altyapı",
              "Üstyapı",
              "Betonarme",
              "Endüstriyel Yapılar",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 transition hover:text-orange-400"
              >
                <ChevronRight size={16} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* İletişim */}
        <div>
          <h3 className="mb-6 text-xl font-bold">İletişim</h3>

          <div className="space-y-5 text-slate-400">
            <div className="flex gap-3">
              <Phone className="text-orange-500" size={18} />
              <span>+90 (212) 000 00 00</span>
            </div>

            <div className="flex gap-3">
              <Mail className="text-orange-500" size={18} />
              <span>info@tegyapi.com</span>
            </div>

            <div className="flex gap-3">
              <MapPin className="text-orange-500" size={18} />
              <span>İstanbul / Türkiye</span>
            </div>
          </div>

         <div className="mt-8 flex gap-4">
  <a
    href="#"
    className="rounded-full bg-slate-900 px-5 py-3 text-sm transition hover:bg-orange-500"
  >
    Instagram
  </a>

  <a
    href="#"
    className="rounded-full bg-slate-900 px-5 py-3 text-sm transition hover:bg-orange-500"
  >
    LinkedIn
  </a>
</div>
        </div>
      </div>

      {/* Alt Çizgi */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-8 py-8 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} TEG Yapı. Tüm hakları saklıdır.</p>

          <p>Designed & Developed by Ali Balkan</p>
        </div>
      </div>
    </footer>
  );
}