import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Landing Pages para Publicidad en Argentina",
  description:
    "Landing pages optimizadas para Meta Ads y Google Ads en Argentina. Páginas de alta conversión para tus campañas publicitarias. Diseño + copy + deploy en 1-2 semanas.",
  alternates: { canonical: "/servicios/landing-page" },
  openGraph: {
    title: "Landing Pages para Publicidad en Argentina | Actify",
    description:
      "Landing pages de alta conversión para Meta Ads y Google Ads. Diseño + copy + deploy en 1-2 semanas.",
  },
};

const features = [
  { icon: "layout", title: "Diseño orientado a conversión", desc: "Cada elemento tiene un propósito: hacer que el visitante tome acción. Sin distracciones ni menús que roben la atención." },
  { icon: "spark", title: "Carga ultrarrápida", desc: "Una landing que carga en más de 3 segundos pierde hasta el 40% de sus visitantes. Optimizamos cada kilobyte para velocidad máxima." },
  { icon: "check", title: "A/B testing listo", desc: "Construimos la landing para que puedas probar variaciones de título, CTA y diseño fácilmente y encontrar la versión que más convierte." },
  { icon: "plug", title: "Formularios y webhooks", desc: "Conectamos el formulario a tu CRM, WhatsApp Business, email o hoja de cálculo. Los leads llegan donde los necesitás." },
  { icon: "globe", title: "Tracking completo", desc: "Pixel de Meta, Google Analytics 4, Google Ads Conversion y eventos de Facebook listos desde el primer día." },
  { icon: "calendar", title: "Entrega en 1–2 semanas", desc: "Diseño, copy, desarrollo y deploy. Desde el brief hasta la landing live en menos de 14 días." },
];

export default function LandingPagePage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <a href="/#servicios">Servicios</a>
            <span className="breadcrumb__sep">›</span>
            <span>Landing Pages</span>
          </nav>
          <h1>Landing Pages para Publicidad en Argentina</h1>
          <p className="lead">
            Creamos landing pages optimizadas para Meta Ads y Google Ads. Diseño que convierte,
            carga rápida y tracking completo. Entrega en 1–2 semanas.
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
          eyebrow="Qué construimos"
          title={<>Una landing page argentina<br />que convierte de verdad.</>}
          sub="No es solo diseño bonito. Es arquitectura de conversión, velocidad técnica y copy que habla con tu cliente ideal."
        />
        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-card__icon"><Icon name={f.icon} size={20} stroke={1.5} /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="two-col">
          <div>
            <SectionHead
              eyebrow="El proceso"
              title={<>De brief a landing live<br />en 10 días hábiles.</>}
            />
            <ul className="check-list">
              {[
                "Reunión de kick-off (30 min): entendemos tu producto, audiencia y competidores",
                "Wireframe y copy: estructura y texto antes del diseño",
                "Diseño en Figma: revisás y aprobás antes de entrar al código",
                "Desarrollo y deploy: landing optimizada y live en tu dominio",
                "Setup de tracking: Pixel, GA4, conversiones configuradas",
                "Soporte 30 días: ajustes sin costo después del lanzamiento",
              ].map((item) => (
                <li key={item}>
                  <span className="check-list__icon"><Icon name="check" size={11} /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ background: "var(--bg-soft)", border: "1px solid var(--line)", borderRadius: "var(--radius-xl)", padding: "40px" }}>
            <p style={{ fontSize: 14, color: "var(--muted-2)", marginBottom: 8, textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 500 }}>
              Precio orientativo
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 36, letterSpacing: "-.03em", color: "var(--brand)", margin: "0 0 6px" }}>
              Desde USD 600
            </p>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
              Landing page con diseño a medida, copy, tracking completo y soporte 30 días.
            </p>
            <a href="/#contacto" className="btn btn--primary" style={{ width: "100%", justifyContent: "center" }}>
              Consultá sin compromiso
            </a>
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
