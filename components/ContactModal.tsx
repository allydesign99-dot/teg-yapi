"use client";

import { useState } from "react";
import { X, Send, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ContactModal({ isOpen, onClose }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Betonarme Yapı İşleri",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "Betonarme Yapı İşleri",
        message: "",
      });
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl md:p-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-6 top-6 rounded-full bg-slate-800 p-2 text-slate-400 transition hover:bg-orange-500 hover:text-white"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 size={64} className="text-orange-500 animate-bounce" />
                <h3 className="mt-6 text-3xl font-bold text-white">Teklif Talebiniz Alındı</h3>
                <p className="mt-3 text-slate-300">
                  Ekibimiz en kısa sürede sizinle iletişime geçecektir. Teşekkür ederiz.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-[4px] text-orange-500">
                    TEG YAPI İLETİŞİM
                  </p>
                  <h3 className="mt-2 text-3xl font-black text-white md:text-4xl">
                    Hemen <span className="text-orange-500">Teklif Alın</span>
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Projenizin detaylarını iletin, mühendislik ekibimiz size özel teklif hazırlasın.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-300">
                        Ad Soyad *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Örn: Ahmet Yılmaz"
                        className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-300">
                        Telefon Numarası *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0 (5XX) XXX XX XX"
                        className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-300">
                        E-posta Adresi
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ahmet@firma.com"
                        className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-slate-300">
                        Hizmet Türü
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-orange-500"
                      >
                        <option value="Betonarme Yapı İşleri">Betonarme Yapı İşleri</option>
                        <option value="Altyapı & Raylı Sistemler">Altyapı & Raylı Sistemler</option>
                        <option value="Konut & Lüks Yaşam">Konut & Lüks Yaşam</option>
                        <option value="Ticari & Endüstriyel Yapı">Ticari & Endüstriyel Yapı</option>
                        <option value="Restorasyon & Güçlendirme">Restorasyon & Güçlendirme</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-300">
                      Proje Notlarınız / Mesajınız
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Proje lokasyonu, yaklaşık metrekare veya miktar detayları..."
                      className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-orange-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-4 font-semibold text-white transition hover:bg-orange-600"
                  >
                    <Send size={18} />
                    Teklif Talebini Gönder
                  </button>
                </form>

                <div className="mt-6 flex flex-wrap items-center justify-between border-t border-slate-800 pt-6 text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <Phone size={14} className="text-orange-500" />
                    +90 (212) 000 00 00
                  </span>
                  <span className="flex items-center gap-2">
                    <Mail size={14} className="text-orange-500" />
                    info@tegyapi.com
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={14} className="text-orange-500" />
                    İstanbul / Türkiye
                  </span>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
