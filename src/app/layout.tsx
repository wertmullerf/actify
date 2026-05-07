import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://TU-DOMINIO.com"),
  title: {
    default: "Actify — Desarrollo Web, Sistemas y Automatizaciones para Pymes en Argentina",
    template: "%s | Actify",
  },
  description:
    "Diseño web para pymes, sistemas a medida y automatización de procesos en Argentina. Equipo profesional y cercano. Presupuesto sin cargo.",
  keywords: [
    "desarrollador web freelance argentina",
    "diseño web para pymes argentina",
    "automatización de procesos pymes argentina",
    "sistema web a medida argentina",
    "página web para empresas argentina",
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://TU-DOMINIO.com",
    siteName: "Actify",
    title: "Actify — Desarrollo Web, Sistemas y Automatizaciones para Pymes en Argentina",
    description:
      "Diseño web profesional para pymes, tiendas online, landing pages y sistemas a medida. Automatizaciones que ahorran tiempo real.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Actify — Desarrollo Web y Sistemas para Pymes en Argentina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Actify — Desarrollo Web y Sistemas para Pymes en Argentina",
    description:
      "Diseño web profesional, sistemas a medida y automatizaciones para pymes argentinas.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
