import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Diseño Web en Mendoza Argentina | Desarrollador Web Freelance",
  description:
    "Diseño y desarrollo web para negocios en Mendoza. Páginas profesionales, mobile-first y optimizadas para Google. Presupuesto sin cargo.",
  alternates: { canonical: "/diseno-web-mendoza" },
  openGraph: {
    title: "Diseño Web en Mendoza Argentina | Actify",
    description: "Diseño web profesional para pymes en Mendoza. Mobile-first y optimizado para Google.",
  },
};

export default function DisenoWebMendozaPage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <span>Diseño Web Mendoza</span>
          </nav>
          <span className="city-badge">
            <Icon name="globe" size={14} /> Mendoza, Argentina
          </span>
          <h1>Diseño Web en Mendoza, Argentina</h1>
          <p className="lead">
            Diseño y desarrollo web para negocios en Mendoza. Trabajamos de forma remota
            con pymes mendocinas de todos los rubros. Páginas profesionales, mobile-first,
            optimizadas para Google. Presupuesto sin cargo.
          </p>
          <div className="hero-actions">
            <a href="/#contacto" className="btn btn--primary btn--lg">
              <Icon name="chat" size={18} /> Pedir presupuesto gratis
            </a>
            <a href="/precios" className="btn btn--ghost btn--lg">
              Ver precios →
            </a>
          </div>
        </div>
      </div>

      <section className="section">
        <SectionHead
          eyebrow="Servicios en Mendoza"
          title={<>Web profesional para negocios<br />mendocinos.</>}
          sub="Bodegas, turismo, industria y servicios — desarrollamos webs para todos los rubros de Mendoza."
        />
        <div className="feature-grid">
          {[
            { icon: "building", title: "Diseño web para pymes en Mendoza", desc: "Sitios institucionales para empresas mendocinas. Mobile-first, SEO local y CMS para que el cliente gestione su contenido." },
            { icon: "cart", title: "Tiendas online para Mendoza", desc: "Ecommerce profesional con WooCommerce para marcas y productores de Mendoza. MercadoPago integrado." },
            { icon: "layout", title: "Landing pages para turismo y servicios", desc: "Páginas de alta conversión para negocios de turismo, gastronomía y servicios en Mendoza." },
            { icon: "spark", title: "Automatizaciones para el agro y la industria", desc: "Integraciones y automatizaciones para bodegas, fincas y empresas industriales de Mendoza." },
          ].map((s) => (
            <div className="feature-card" key={s.title}>
              <div className="feature-card__icon"><Icon name={s.icon} size={20} stroke={1.5} /></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
