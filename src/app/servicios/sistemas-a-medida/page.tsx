import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Desarrollo de Sistemas Web desde Cero en Argentina",
  description:
    "Desarrollo sistemas web a medida para empresas en Argentina: CRM, gestión de stock, facturación, portales de clientes. Desde la idea hasta el deploy.",
  alternates: { canonical: "/servicios/sistemas-a-medida" },
  openGraph: {
    title: "Desarrollo de Sistemas Web a Medida en Argentina | Actify",
    description:
      "CRM, sistemas de gestión y aplicaciones web a medida para pymes argentinas. Del relevamiento al deploy.",
  },
};

const types = [
  { icon: "building", title: "CRM para pymes", desc: "Gestión de clientes, seguimiento de ventas, pipeline y comunicaciones. A medida de tu proceso comercial, no al revés." },
  { icon: "code", title: "Sistema de stock e inventario", desc: "Control de productos, movimientos, alertas de stock mínimo e integración con tu punto de venta o ecommerce." },
  { icon: "layout", title: "Portal de clientes / área privada", desc: "Zona privada donde tus clientes consultan pedidos, facturas, documentos o el estado de sus proyectos." },
  { icon: "spark", title: "Sistema de facturación y presupuestos", desc: "Generación de presupuestos, seguimiento de aprobaciones y facturación integrada con AFIP." },
  { icon: "workflow", title: "Panel de administración personalizado", desc: "Dashboard con las métricas que realmente importan para tu negocio. Sin datos irrelevantes ni funciones que nunca usás." },
  { icon: "plug", title: "Aplicación web interna para equipos", desc: "Herramientas internas para coordinar equipos: asignación de tareas, seguimiento de procesos, reportes operativos." },
];

export default function SistemasAMedidaPage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <a href="/#servicios">Servicios</a>
            <span className="breadcrumb__sep">›</span>
            <span>Sistemas a Medida</span>
          </nav>
          <h1>Desarrollo de Sistemas Web a Medida en Argentina</h1>
          <p className="lead">
            Construimos sistemas web para empresas argentinas desde cero: CRM, gestión
            de stock, portales de clientes y aplicaciones internas. Código tuyo, sin
            dependencias de plataformas de terceros.
          </p>
          <div className="hero-actions">
            <a href="/#contacto" className="btn btn--primary btn--lg">
              <Icon name="chat" size={18} /> Contame tu idea
            </a>
            <a href="/blog/sistema-gestion-web-pequenas-empresas-argentina" className="btn btn--ghost btn--lg">
              ¿Cuándo conviene? →
            </a>
          </div>
        </div>
      </div>

      <section className="section">
        <SectionHead
          eyebrow="Tipos de sistemas"
          title={<>¿Qué tipo de sistema<br />podemos construir?</>}
          sub="Desde un CRM simple hasta una plataforma multi-usuario. Todo a medida de tus procesos reales."
        />
        <div className="feature-grid">
          {types.map((t) => (
            <div className="feature-card" key={t.title}>
              <div className="feature-card__icon"><Icon name={t.icon} size={20} stroke={1.5} /></div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="two-col">
          <div>
            <SectionHead
              eyebrow="Proceso de desarrollo"
              title={<>Del relevamiento<br />al sistema en producción.</>}
            />
            <ul className="check-list">
              {[
                "Relevamiento: mapeamos los procesos, actores y flujos de datos",
                "Wireframes: estructuras de pantallas antes de entrar al diseño",
                "Desarrollo por sprints: validás cada módulo antes de avanzar",
                "Testing: probamos con datos reales antes del lanzamiento",
                "Deploy y capacitación: tu equipo opera desde el día uno",
                "Soporte y mejoras: el sistema evoluciona con tu negocio",
              ].map((item) => (
                <li key={item}>
                  <span className="check-list__icon"><Icon name="check" size={11} /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Stack tecnológico" title="Tecnologías que usamos" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                ["Frontend", "Next.js, React, TypeScript"],
                ["Backend", "Node.js, Python, PHP"],
                ["Base de datos", "PostgreSQL, MySQL"],
                ["Autenticación", "NextAuth, JWT, OAuth"],
                ["Deploy", "Vercel, DigitalOcean, AWS"],
                ["Integraciones", "REST APIs, webhooks, n8n"],
              ].map(([k, v]) => (
                <div key={k} style={{ background: "var(--bg-soft)", border: "1px solid var(--line)", borderRadius: "var(--radius)", padding: "14px 16px" }}>
                  <p style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--muted-2)", margin: "0 0 4px" }}>{k}</p>
                  <p style={{ fontSize: 14, fontWeight: 500, margin: 0, color: "var(--ink)" }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead eyebrow="Preguntas frecuentes" title="Sistemas a medida para empresas" />
        <div style={{ maxWidth: 720, borderTop: "1px solid var(--line)" }}>
          {[
            { q: "¿Cuánto cuesta un sistema web a medida en Argentina?", a: "Un sistema chico (CRM básico, portal de clientes) arranca en USD 4.000. Sistemas más complejos con múltiples módulos pueden llegar a USD 15.000 o más. Trabajamos por sprints, así que podés empezar con lo esencial e ir sumando módulos según el presupuesto disponible." },
            { q: "¿Cuánto tarda el desarrollo?", a: "Un sistema básico toma entre 6 y 10 semanas. Sistemas más complejos requieren 3 a 6 meses. Usamos metodología ágil con sprints semanales para que veas avances constantes." },
            { q: "¿Qué pasa si necesito cambios después del lanzamiento?", a: "El código te pertenece y queda en tu repositorio. Podés trabajar con nosotros en un retainer mensual para mantenimiento y nuevas funcionalidades, o con otro equipo si lo preferís." },
            { q: "¿Por qué un sistema a medida y no Salesforce o SAP?", a: "Salesforce y SAP son excelentes para empresas grandes, pero para pymes son caros y complejos. Un sistema a medida se adapta exactamente a tus procesos, no al revés, y el costo total suele ser menor al año de licencias de un software enlatado." },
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
