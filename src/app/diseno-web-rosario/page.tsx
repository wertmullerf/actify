import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Diseño Web en Rosario Argentina | Desarrollo Web para Pymes",
  description:
    "Desarrollo web profesional para pymes y emprendedores en Rosario. Landing pages, tiendas online y sitios corporativos. Pedí tu presupuesto.",
  alternates: { canonical: "/diseno-web-rosario" },
  openGraph: {
    title: "Diseño Web en Rosario Argentina | Actify",
    description: "Desarrollo web profesional para pymes en Rosario. Presupuesto sin cargo.",
  },
};

export default function DisenoWebRosarioPage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <span>Diseño Web Rosario</span>
          </nav>
          <span className="city-badge">
            <Icon name="globe" size={14} /> Rosario, Santa Fe
          </span>
          <h1>Diseño Web en Rosario, Argentina</h1>
          <p className="lead">
            Desarrollo web profesional para pymes y emprendedores en Rosario. Trabajamos
            de forma remota con la misma atención y calidad que si estuviéramos a la vuelta
            de la esquina. Presupuesto sin cargo.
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
          eyebrow="Servicios en Rosario"
          title={<>Diseño web y sistemas<br />para negocios rosarinos.</>}
          sub="Desde una landing page hasta ecommerce completo para negocios de Rosario y la región."
        />
        <div className="feature-grid">
          {[
            { icon: "building", title: "Diseño web para pymes en Rosario", desc: "Sitios corporativos para empresas rosarinas. Mobile-first, SEO técnico incluido y CMS para editar sin programar." },
            { icon: "cart", title: "Tiendas online para Rosario", desc: "Ecommerce con WooCommerce, MercadoPago y diseño a medida para marcas y negocios de Rosario." },
            { icon: "layout", title: "Landing pages para publicidad", desc: "Páginas de alta conversión para campañas digitales de negocios rosarinos." },
            { icon: "spark", title: "Automatizaciones y sistemas", desc: "Automatizamos procesos y construimos sistemas a medida para empresas de Rosario y Santa Fe." },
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
