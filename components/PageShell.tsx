"use client";

import { useState } from "react";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function PageShell({ children }: { children: React.ReactNode }) {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <Navbar onOpenContact={() => setIsContactOpen(true)} />
      {children}
      <Footer />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
