import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageShell from "@/components/PageShell";

const principles = ["Çevreye duyarlı uygulama", "Fen ve sanat kurallarına uyum", "Şeffaf saha koordinasyonu"];

export default function AboutPage() {
  return (
    <PageShell>
      <main className="bg-slate-950 pt-24 text-white">
        <section className="relative overflow-hidden border-b border-white/10 bg-slate-900 px-8 py-24 md:py-32">
          <div className="absolute inset-0 opacity-20"><Image src="/images/2014-MARMARAY/IMG_0137.JPG" alt="" fill className="object-cover" priority /></div>
          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[5px] text-orange-400">KURUMSAL</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight md:text-7xl">Mühendislikte güveni,<br /><span className="text-orange-500">sahada hassasiyeti</span> büyütüyoruz.</h1>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-14 px-8 py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[5px] text-orange-500">TEG YAPI HAKKINDA</p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">2015&apos;ten bu yana kalıcı değer üretiyoruz.</h2>
            <p className="mt-7 text-lg leading-8 text-slate-300">İnşaat Mühendisi Turgay Erol tarafından kurulan TEG Yapı; çevreye duyarlı, fen ve sanat kurallarına uygun üstyapı ve altyapı taahhüt hizmetleri sunar.</p>
            <p className="mt-5 leading-8 text-slate-400">Metro istasyonlarından marinalara, konutlardan ticari yapılara uzanan referans portföyünde; planlama, saha uygulaması ve teslim disiplinini birlikte ele alır.</p>
            <ul className="mt-8 space-y-4 text-slate-200">{principles.map((principle) => <li key={principle} className="flex items-center gap-3"><CheckCircle2 className="text-orange-500" size={20} />{principle}</li>)}</ul>
            <Link href="/referanslar" className="mt-10 inline-flex items-center gap-3 rounded-xl bg-orange-500 px-6 py-4 font-bold transition hover:bg-orange-600">Referansları incele <ArrowRight size={19} /></Link>
          </div>
          <div className="relative min-h-[430px] overflow-hidden rounded-3xl border border-white/10"><Image src="/images/2014-MARMARAY/IMG-20140704-00604.jpg" alt="TEG Yapı saha uygulaması" fill className="object-cover" /></div>
        </section>
      </main>
    </PageShell>
  );
}
