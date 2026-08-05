import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "TEG Yapı | Altyapı, Üstyapı ve Betonarme Taahhüt",
  description:
    "TEG Yapı, altyapı, üstyapı ve betonarme yapı projelerinde güvenilir taahhüt hizmetleri sunmaktadır.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${manrope.variable} antialiased scroll-smooth`}
    >
      <body className="bg-slate-950 text-white font-sans">
        {children}
      </body>
    </html>
  );
}