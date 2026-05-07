import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Diseño Web en Córdoba Argentina | Desarrollador Web Freelance Córdoba",
  description:
    "Diseño web profesional para negocios en Córdoba. Tiendas online, landing pages y sitios corporativos. Contacto directo con el desarrollador. Presupuesto sin cargo.",
  alternates: { canonical: "/diseno-web-cordoba" },
  openGraph: {
    title: "Diseño Web en Córdoba Argentina | Actify",
    description: "Diseño y desarrollo web profesional para pymes en Córdoba. Presupuesto sin cargo.",
  },
};

export default function DisenoWebCordobaPage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <span>Diseño Web Córdoba</span>
          </nav>
          <span className="city-badge">
            <Icon name="globe" size={14} /> Córdoba, Argentina
          </span>
          <h1>Diseño Web en Córdoba, Argentina</h1>
          <p className="lead">
            Diseño y desarrollo web profesional para pymes y negocios en Córdoba. Trabajamos
            de forma remota con equipos cordobeses — mismo nivel de atención, sin costo
            de traslado. Presupuesto sin cargo.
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
          eyebrow="Servicios en Córdoba"
          title={<>Desarrollo web para pymes<br />de Córdoba.</>}
          sub="Tiendas online, landing pages, sistemas a medida y automatizaciones para negocios cordobeses."
        />
        <div className="feature-grid">
          {[
            { icon: "building", title: "Diseño web para pymes cordobesas", desc: "Sitios web profesionales para empresas de Córdoba. Diseño moderno, SEO técnico y CMS para editar sin programar." },
            { icon: "cart", title: "Tiendas online WooCommerce", desc: "Ecommerce profesional con MercadoPago, gestión de stock y diseño a medida para marcas de Córdoba." },
            { icon: "layout", title: "Landing pages de alta conversión", desc: "Páginas optimizadas para campañas de Meta Ads y Google Ads enfocadas en el mercado cordobés." },
            { icon: "spark", title: "Automatización de procesos", desc: "Automatizamos WhatsApp, facturación, turnos y CRM para pymes de Córdoba." },
          ].map((s) => (
            <div className="feature-card" key={s.title}>
              <div className="feature-card__icon"><Icon name={s.icon} size={20} stroke={1.5} /></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="Trabajo remoto"
          title="¿Cómo trabajamos con clientes en Córdoba?"
          sub="El 90% del proceso es remoto — igual de efectivo que presencial, sin los costos de viaje."
        />
        <ul className="check-list" style={{ maxWidth: 640 }}>
          {[
            "Reunión inicial por videollamada (30 min, sin cargo)",
            "Wireframes y diseño compartidos por Figma para revisión en tiempo real",
            "Avances semanales por email y WhatsApp",
            "Llamada de presentación antes del lanzamiento",
            "Soporte post-lanzamiento por WhatsApp y email",
          ].map((item) => (
            <li key={item}><span className="check-list__icon"><Icon name="check" size={11} /></span>{item}</li>
          ))}
        </ul>
      </section>
    </InnerPageLayout>
  );
}
