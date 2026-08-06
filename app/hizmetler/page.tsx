import { Building2, Construction, Hammer, ArrowRight } from "lucide-react";
import PageShell from "@/components/PageShell";

const services = [
  { title: "Altyapı İşleri", icon: Construction, text: "Metro, istasyon, depo sahası, yol, drenaj ve çevresel altyapı uygulamalarında planlı saha yönetimi." },
  { title: "Betonarme ve Kaba Yapı", icon: Building2, text: "Temelden taşıyıcı sisteme; güçlü, kontrollü ve proje standartlarına uygun betonarme uygulamaları." },
  { title: "İnce Yapı ve Çelik", icon: Hammer, text: "Ticari ve endüstriyel yapılarda ince iş, çelik yapı ve tamamlayıcı imalatlarda koordineli teslim." },
];

export default function ServicesPage() {
  return <PageShell><main className="bg-slate-950 pt-24 text-white"><section className="relative isolate overflow-hidden px-8 py-24"><div aria-hidden="true" className="absolute inset-0 -z-20 bg-cover bg-center opacity-25" style={{ backgroundImage: "url('https://images.pexels.com/photos/38449888/pexels-photo-38449888/free-photo-of-izmir-de-kule-vincli-insaat-sahasi.jpeg?auto=compress&cs=tinysrgb&w=1800')" }} /><div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/80" /><div className="relative mx-auto max-w-7xl"><p className="text-sm font-semibold uppercase tracking-[5px] text-orange-500">UZMANLIK ALANLARI</p><h1 className="mt-5 max-w-3xl text-5xl font-black md:text-7xl">Her ölçekte iş için <span className="text-orange-500">mühendislik disiplini.</span></h1><p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">Uygulama deneyimimizi, projenin ihtiyacına uygun saha organizasyonu ve kaliteli işçilikle bir araya getiriyoruz.</p><div className="mt-16 grid gap-6 lg:grid-cols-3">{services.map(({ title, icon: Icon, text }) => <article key={title} className="group rounded-3xl border border-white/10 bg-slate-950/75 p-8 backdrop-blur-sm transition hover:-translate-y-2 hover:border-orange-500"><Icon size={44} className="text-orange-500" /><h2 className="mt-12 text-3xl font-bold">{title}</h2><p className="mt-5 leading-8 text-slate-300">{text}</p><a href="mailto:info@tegyapi.com" className="mt-9 inline-flex items-center gap-2 font-bold text-orange-400">Projenizi konuşalım <ArrowRight size={18} /></a></article>)}</div></div></section></main></PageShell>;
}
