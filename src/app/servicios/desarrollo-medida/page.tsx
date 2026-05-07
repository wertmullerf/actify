import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Desarrollo Web a Medida para Empresas en Argentina",
  description:
    "Sistemas web, CRM y aplicaciones a medida para pymes en Argentina. Desarrollo desde cero según tus procesos. Presupuesto sin cargo.",
  alternates: { canonical: "/servicios/desarrollo-medida" },
  openGraph: {
    title: "Desarrollo Web a Medida para Empresas en Argentina | Actify",
    description:
      "Sistemas web y aplicaciones a medida para pymes argentinas. Código tuyo, procesos propios.",
  },
};

export default function DesarrolloMedidaPage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <a href="/#servicios">Servicios</a>
            <span className="breadcrumb__sep">›</span>
            <span>Desarrollo a Medida</span>
          </nav>
          <h1>Desarrollo a Medida para Pymes en Argentina</h1>
          <p className="lead">
            Construimos aplicaciones web y sistemas personalizados para empresas argentinas.
            El código es tuyo, el proceso es el tuyo y el resultado se adapta exactamente a
            como operás. Sin pagar por funciones que no usás.
          </p>
          <div className="hero-actions">
            <a href="/#contacto" className="btn btn--primary btn--lg">
              <Icon name="chat" size={18} /> Hablemos de tu proyecto
            </a>
            <a href="/servicios/sistemas-a-medida" className="btn btn--ghost btn--lg">
              Ver tipos de sistemas →
            </a>
          </div>
        </div>
      </div>

      <section className="section">
        <SectionHead
          eyebrow="Desarrollo a medida"
          title={<>Software que se adapta<br />a tu empresa, no al revés.</>}
          sub="Desarrollamos desde cero aplicaciones web, sistemas de gestión y herramientas internas que resuelven exactamente los problemas de tu negocio."
        />
        <div className="feature-grid">
          {[
            { icon: "workflow", title: "Relevamiento de procesos", desc: "Antes de escribir código, entendemos cómo operás. Mapeamos flujos, actores y puntos de dolor para diseñar la solución correcta." },
            { icon: "layout", title: "Diseño UX antes del desarrollo", desc: "Wireframes y prototipos interactivos para que veas y apruebes la experiencia antes de que entremos al código." },
            { icon: "code", title: "Stack moderno y mantenible", desc: "Next.js, PostgreSQL, TypeScript. Tecnologías con soporte a largo plazo para que el sistema pueda mantenerse y crecer sin problemas." },
            { icon: "rocket", title: "Deploy en la nube", desc: "Desplegamos en Vercel, DigitalOcean o AWS según el caso. Alta disponibilidad y backups automáticos incluidos." },
            { icon: "plug", title: "Integraciones con sistemas existentes", desc: "Conectamos con tu CRM, ERP, sistema contable, AFIP o cualquier herramienta que ya uses mediante APIs." },
            { icon: "check", title: "Código tuyo, sin lock-in", desc: "Todo el código queda en tu repositorio. Podés seguir desarrollando con otro equipo si lo necesitás. Sin dependencias forzadas." },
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
        <SectionHead
          eyebrow="Sistema web para empresas argentina"
          title={<>¿Cuándo conviene desarrollar<br />un sistema propio?</>}
          sub="Un sistema a medida tiene sentido cuando los procesos de tu empresa no encajan en ningún software genérico."
        />
        <div className="two-col">
          <div style={{ background: "var(--bg-soft)", border: "1px solid var(--line)", borderRadius: "var(--radius-xl)", padding: "32px" }}>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, color: "var(--brand)", marginBottom: 16 }}>Conviene un sistema a medida cuando...</p>
            <ul className="check-list">
              {[
                "Usás hojas de cálculo para procesos críticos del negocio",
                "Tu software actual no se integra con las herramientas que usás",
                "Pagás por funciones que no usás en un software enlatado",
                "Tus procesos son únicos y no se adaptan a soluciones genéricas",
                "Necesitás integraciones específicas (AFIP, MercadoPago, WhatsApp, etc.)",
              ].map((item) => (
                <li key={item}><span className="check-list__icon"><Icon name="check" size={11} /></span>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ background: "var(--bg-soft)", border: "1px solid var(--line)", borderRadius: "var(--radius-xl)", padding: "32px" }}>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, color: "var(--muted)", marginBottom: 16 }}>Quizás no conviene si...</p>
            <ul className="check-list">
              {[
                "Tu proceso encaja perfectamente en herramientas como Trello o Notion",
                "Tenés un negocio de menos de 6 meses y los procesos aún no están definidos",
                "El presupuesto disponible es inferior a USD 3.000",
                "Necesitás algo funcional esta semana",
              ].map((item) => (
                <li key={item}><span className="check-list__icon" style={{ background: "var(--line)", color: "var(--muted)" }}><Icon name="minus" size={11} /></span>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </InnerPageLayout>
  );
}
