import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Works from "@/components/Works";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Actify — Desarrollo Web, Sistemas y Automatizaciones",
  description:
    "Equipo de desarrollo web en Argentina especializado en diseño web para pymes, tiendas online, sistemas a medida y automatización de procesos.",
  url: "https://TU-DOMINIO.com",
  telephone: "+54-TU-TELEFONO",
  email: "hola@actify.dev",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buenos Aires",
    addressCountry: "AR",
  },
  areaServed: ["Buenos Aires", "Córdoba", "Rosario", "Mendoza", "Argentina"],
  serviceType: [
    "Diseño Web para Pymes",
    "Desarrollo Web",
    "Tiendas Online con WooCommerce",
    "Landing Pages",
    "Desarrollo de Sistemas a Medida",
    "Automatización de Procesos",
    "CRM a Medida",
    "Integración de Sistemas",
  ],
  priceRange: "$$",
  sameAs: [
    "https://www.linkedin.com/company/actify",
    "https://www.instagram.com/actify",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Works />
        <Process />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
