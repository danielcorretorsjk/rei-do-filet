import type { Metadata } from "next";
import { Barlow_Condensed, Lora, Work_Sans } from "next/font/google";
import "./globals.css";

const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const editorial = Lora({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = Work_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Rei do Filét & Pizzaria 506 | São José dos Campos",
  description:
    "Rei do Filét & Pizzaria 506: tradição em filé e pizza desde 1981, no Jardim Esplanada, em São José dos Campos.",
  keywords: [
    "Rei do Filét",
    "Rei do Filet",
    "pizzaria em São José dos Campos",
    "filé em São José dos Campos",
    "restaurante Jardim Esplanada",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Rei do Filét & Pizzaria 506 | São José dos Campos",
    description:
      "Tradição em filé e pizza desde 1981, no Jardim Esplanada.",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/images/hero-filet.webp", width: 1672, height: 941, alt: "Filé mignon — conceito visual Rei do Filét 506" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rei do Filét & Pizzaria 506",
    description: "Filé no ponto, pizza no capricho. Desde 1981 em São José dos Campos.",
    images: ["/images/hero-filet.webp"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${editorial.variable} ${sans.variable}`}>
        {children}
      </body>
    </html>
  );
}
