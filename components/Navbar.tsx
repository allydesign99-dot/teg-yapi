"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { title: "Anasayfa", href: "/" },
  { title: "Kurumsal", href: "/hakkimizda" },
  { title: "Hizmetler", href: "/hizmetler" },
  { title: "Projeler", href: "/projeler" },
  { title: "Referanslar", href: "/referanslar" },
];

interface NavbarProps {
  onOpenContact?: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-slate-950/90 backdrop-blur-xl shadow-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-8">
          <Link href="/">
            <Image
              src="/logos/teg-logo-beyaz.png"
              alt="TEG Yapı"
              width={180}
              height={60}
              priority
              className="h-16 w-auto"
            />
          </Link>

          {/* Desktop */}

          <nav className="hidden items-center gap-10 md:flex">
            {links.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="relative font-medium text-white transition hover:text-orange-400 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-orange-500 after:transition-all hover:after:w-full"
              >
                {link.title}
              </Link>
            ))}

            <button
              onClick={() => onOpenContact?.()}
              className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600 cursor-pointer"
            >
              Teklif Al
            </button>
          </nav>

          {/* Mobile Button */}

          <button
            onClick={() => setOpen(!open)}
            className="text-white md:hidden"
          >
            {open ? <X size={34} /> : <Menu size={34} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col bg-slate-950 pt-32"
          >
            <div className="flex flex-col px-10">

              {links.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-slate-800 py-6 text-3xl font-bold text-white transition hover:text-orange-500"
                >
                  {link.title}
                </Link>
              ))}

              <button
                onClick={() => {
                  setOpen(false);
                  onOpenContact?.();
                }}
                className="mt-12 rounded-xl bg-orange-500 py-5 text-center text-xl font-bold text-white cursor-pointer"
              >
                Teklif Al
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
