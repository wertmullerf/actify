import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Diseño Web para Pymes en Buenos Aires | Desarrollador Web CABA",
  description:
    "Diseño y desarrollo web para pymes y empresas en Buenos Aires. Páginas profesionales, tiendas online y landing pages. Presupuesto gratis.",
  alternates: { canonical: "/diseno-web-buenos-aires" },
  openGraph: {
    title: "Diseño Web para Pymes en Buenos Aires | Actify",
    description: "Diseño web profesional para pymes en Buenos Aires y CABA. Presupuesto sin cargo.",
  },
};

export default function DisenoWebBuenosAiresPage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <span>Diseño Web Buenos Aires</span>
          </nav>
          <span className="city-badge">
            <Icon name="globe" size={14} /> Buenos Aires · CABA
          </span>
          <h1>Diseño Web para Pymes en Buenos Aires</h1>
          <p className="lead">
            Equipo de desarrolladores web en Buenos Aires especializado en pymes y negocios
            locales. Diseñamos webs profesionales, tiendas online y landing pages para
            empresas de CABA y Gran Buenos Aires. Presupuesto sin cargo.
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
          eyebrow="Servicios en Buenos Aires"
          title={<>Desarrollo web profesional<br />para pymes porteñas.</>}
          sub="Desde una landing page hasta un sistema a medida. Trabajamos con pymes de todos los rubros en CABA y GBA."
        />
        <div className="feature-grid">
          {[
            { icon: "building", title: "Diseño web para pymes en Buenos Aires", desc: "Sitios corporativos y webs institucionales para empresas de CABA. Diseño a medida, SEO incluido y CMS para gestionar el contenido.", link: "/servicios/diseno-web-pymes" },
            { icon: "cart", title: "Tiendas online WooCommerce", desc: "Ecommerce profesional para marcas y negocios de Buenos Aires. MercadoPago, gestión de stock y diseño a medida de tu marca.", link: "/servicios/tienda-online-woocommerce" },
            { icon: "layout", title: "Landing pages para publicidad", desc: "Landing pages optimizadas para Meta Ads y Google Ads. Alta conversión y carga ultrarrápida.", link: "/servicios/landing-page" },
            { icon: "spark", title: "Automatizaciones para pymes", desc: "WhatsApp, CRM, facturación AFIP y turnos automáticos para negocios de Buenos Aires.", link: "/servicios/automatizaciones" },
            { icon: "workflow", title: "Sistemas a medida para empresas", desc: "CRM, portales de clientes y aplicaciones web para empresas de CABA que necesitan software propio.", link: "/servicios/sistemas-a-medida" },
            { icon: "plug", title: "Integraciones entre plataformas", desc: "Conectamos tus sistemas: CRM, ERP, AFIP, MercadoPago y cualquier herramienta que usés.", link: "/servicios/desarrollo-medida" },
          ].map((s) => (
            <a href={s.link} className="feature-card" key={s.title} style={{ textDecoration: "none", cursor: "pointer" }}>
              <div className="feature-card__icon"><Icon name={s.icon} size={20} stroke={1.5} /></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="¿Por qué elegirnos?"
          title={<>Desarrolladores web en Buenos Aires<br />con resultados reales.</>}
          sub="Somos un equipo con base en Buenos Aires y más de 30 proyectos entregados para pymes de CABA y GBA."
        />
        <ul className="check-list" style={{ maxWidth: 640 }}>
          {[
            "Reuniones presenciales en CABA disponibles si lo necesitás",
            "Diseñadores web con foco en conversión, no solo en estética",
            "SEO técnico incluido en todos los proyectos — aparecés en Google desde el día uno",
            "Entrega en 2 a 6 semanas según el tipo de proyecto",
            "Precios en pesos o dólares, con pago en cuotas disponible",
            "30 días de soporte post-lanzamiento sin cargo adicional",
          ].map((item) => (
            <li key={item}><span className="check-list__icon"><Icon name="check" size={11} /></span>{item}</li>
          ))}
        </ul>
      </section>
    </InnerPageLayout>
  );
}
