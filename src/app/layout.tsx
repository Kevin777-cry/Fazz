import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontTitle = Outfit({
  subsets: ["latin"],
  variable: "--font-title",
  weight: ["500", "600", "700", "800"],
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FloraCosméticos | Catálogo Digital de Cosméticos Naturais & Botânicos",
  description: "Descubra produtos de beleza limpa, 100% veganos e orgânicos. Catálogo multimarcas com entrega direta e pedido rápido via WhatsApp.",
  keywords: ["cosméticos naturais", "clean beauty", "vegano", "organico", "skincare natural", "aromaterapia"],
  openGraph: {
    title: "FloraCosméticos | Cosméticos Naturais & Botânicos",
    description: "Sua curadoria multimarcas de beleza natural, vegana e sustentável.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fontTitle.variable} ${fontSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#2A382A] antialiased selection:bg-[#B08D57]/20 selection:text-[#3F5B3F]">
        {children}
      </body>
    </html>
  );
}
