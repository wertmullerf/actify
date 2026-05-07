import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Precios 2026 — Web, Automatizaciones y Sistemas en Argentina",
  description:
    "Precios reales 2026 para diseño web, automatización de procesos y sistemas a medida en Argentina. Sin letra chica. Presupuesto personalizado sin cargo.",
  alternates: { canonical: "/precios" },
  openGraph: {
    title: "Precios 2026 — Desarrollo Web y Sistemas en Argentina | Actify",
    description:
      "Precios orientativos 2026 para diseño web para pymes, automatizaciones y sistemas a medida en Argentina.",
  },
};

const plans = [
  {
    title: "Landing Page",
    range: "USD 600 – 1.200",
    note: "pago único",
    desc: "Ideal para campañas de Meta Ads o Google Ads. Una página con foco total en la conversión.",
    features: [
      "Diseño a medida + copy incluido",
      "Carga ultrarrápida (< 2 segundos)",
      "Tracking: Meta Pixel, GA4, conversiones",
      "Formulario conectado a tu CRM o WhatsApp",
      "Deploy en tu dominio",
      "Soporte 30 días post-lanzamiento",
    ],
  },
  {
    title: "Sitio Web para Pymes",
    range: "USD 900 – 2.500",
    note: "pago único",
    featured: true,
    badge: "Más elegido",
    desc: "Web corporativa completa con hasta 8 secciones, blog opcional y CMS para editar sin tocar código.",
    features: [
      "Diseño a medida de tu marca",
      "Hasta 8 secciones / páginas internas",
      "CMS para editar sin programar",
      "SEO técnico completo (meta tags, schema, sitemap)",
      "Certificado SSL + hosting primer año",
      "Mobile-first, optimizado para Google",
      "Soporte 30 días post-lanzamiento",
    ],
  },
  {
    title: "Tienda Online WooCommerce",
    range: "USD 1.500 – 4.000",
    note: "pago único",
    desc: "Ecommerce profesional con catálogo ilimitado, MercadoPago y panel de gestión.",
    features: [
      "Diseño a medida de tu tienda",
      "Catálogo de productos sin límite",
      "MercadoPago, Modo y Stripe",
      "Gestión de stock automática",
      "SEO para ecommerce (schema, sitemap de productos)",
      "Panel de administración de pedidos",
      "Soporte 30 días post-lanzamiento",
    ],
  },
  {
    title: "Automatización de Procesos",
    range: "USD 800 – 3.500",
    note: "por flujo automatizado",
    desc: "WhatsApp, facturación AFIP, turnos, CRM o cualquier proceso repetitivo que consuma tiempo.",
    features: [
      "Diagnóstico gratuito del proceso",
      "Diseño del flujo de automatización",
      "Desarrollo e integración con sistemas existentes",
      "Testing con datos reales",
      "Capacitación al equipo",
      "Monitoreo y alertas de errores",
    ],
  },
  {
    title: "Sistema a Medida",
    range: "USD 4.000 – 15.000+",
    note: "por proyecto o por sprint",
    desc: "CRM, sistema de gestión, portal de clientes o aplicación interna. Desde el relevamiento hasta el deploy.",
    features: [
      "Relevamiento de procesos incluido",
      "Wireframes y diseño UX",
      "Desarrollo por sprints semanales",
      "Base de datos PostgreSQL",
      "Integraciones: AFIP, APIs externas, CRM",
      "Deploy en la nube con backups",
      "Código en tu repositorio (sin lock-in)",
    ],
  },
];

export default function PreciosPage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <span>Precios</span>
          </nav>
          <h1>Precios de Desarrollo Web, Sistemas y Automatizaciones en Argentina 2026</h1>
          <p className="lead">
            Precios orientativos reales. Sin letra chica ni cargos sorpresa. Cada proyecto
            es único — estos rangos te dan una idea antes de pedir un presupuesto
            personalizado y sin cargo.
          </p>
        </div>
      </div>

      <section className="section">
        <SectionHead
          eyebrow="Precios 2026"
          title={<>¿Cuánto cuesta diseño web<br />para pymes en Argentina?</>}
          sub="Los precios están en USD para referencia. Aceptamos pago en pesos al tipo de cambio del día, por etapas o con anticipo y saldo al finalizar."
        />
        <div className="price-grid">
          {plans.map((p) => (
            <div className={`price-card ${p.featured ? "price-card--featured" : ""}`} key={p.title}>
              {p.badge && <span className="price-card__badge">{p.badge}</span>}
              <h3>{p.title}</h3>
              <div className="price-card__range">{p.range}</div>
              <div className="price-card__note">{p.note}</div>
              <p className="price-card__desc">{p.desc}</p>
              <ul className="price-card__list">
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={14} stroke={2} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="Cómo pagamos"
          title="Condiciones de pago"
          sub="Trabajamos con formas de pago flexibles para pymes argentinas."
          align="center"
        />
        <div className="feature-grid" style={{ maxWidth: 900, margin: "0 auto" }}>
          {[
            { icon: "code", title: "Pago en pesos o dólares", desc: "Aceptamos transferencia bancaria en ARS al tipo de cambio del día, o pago en USD por Wise, PayPal o cripto." },
            { icon: "calendar", title: "Pago en etapas", desc: "50% de anticipo para arrancar y 50% contra entrega. En proyectos más largos dividimos en hitos mensuales." },
            { icon: "check", title: "Presupuesto sin cargo", desc: "Antes de comprometerte recibís un presupuesto detallado con alcance, cronograma y precio fijo. Sin sorpresas." },
          ].map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-card__icon"><Icon name={f.icon} size={20} stroke={1.5} /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead eyebrow="Preguntas frecuentes" title="Preguntas sobre precios" />
        <div style={{ maxWidth: 720, borderTop: "1px solid var(--line)" }}>
          {[
            { q: "¿Los precios son en dólares o pesos?", a: "Los precios orientativos están en USD para facilitar la comparación. Aceptamos pago en pesos argentinos al tipo de cambio del día de la factura. También podés pagar en USD mediante Wise, PayPal o transferencia internacional." },
            { q: "¿Hay costos mensuales después del lanzamiento?", a: "El único costo mensual es el hosting, que corre por tu cuenta (entre USD 10 y 30/mes dependiendo del proyecto). El diseño, desarrollo y soporte inicial no tienen costo mensual." },
            { q: "¿Se puede pagar en cuotas?", a: "Sí. Para proyectos grandes trabajamos con hitos: 50% de anticipo, y el resto dividido en entregas mensuales. No cobramos intereses." },
            { q: "¿Por qué son orientativos los precios?", a: "Porque cada proyecto es único. Una pyme puede necesitar una landing simple o un sistema complejo con integraciones. El presupuesto final depende del alcance específico." },
          ].map((item) => (
            <div key={item.q} style={{ borderBottom: "1px solid var(--line)", padding: "22px 0" }}>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 17, margin: "0 0 8px", letterSpacing: "-.01em" }}>{item.q}</p>
              <p style={{ color: "var(--muted)", fontSize: 15, margin: 0 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
