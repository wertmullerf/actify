import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Automatización de Procesos para Pymes en Argentina",
  description:
    "Automatizá WhatsApp, facturación, turnos, CRM y más en tu pyme argentina. Integraciones entre sistemas y flujos automáticos que ahorran tiempo real.",
  alternates: { canonical: "/servicios/automatizaciones" },
  openGraph: {
    title: "Automatización de Procesos para Pymes en Argentina | Actify",
    description:
      "Automatizá WhatsApp, facturación, turnos y CRM. Integraciones entre sistemas que ahorran horas reales a tu pyme.",
  },
};

const useCases = [
  {
    icon: "wa",
    title: "WhatsApp Business + CRM",
    desc: "Conectamos WhatsApp Business a tu CRM para que cada consulta quede registrada automáticamente. Respuestas automáticas para fuera de horario y seguimiento de leads sin esfuerzo manual.",
  },
  {
    icon: "code",
    title: "Facturación automática con AFIP",
    desc: "Integración entre tu sistema de ventas y la facturación electrónica. Cada venta genera su factura AFIP automáticamente y la envía al cliente por email.",
  },
  {
    icon: "calendar",
    title: "Sistema de turnos online",
    desc: "Tus clientes reservan turno desde tu web o WhatsApp. Reciben confirmación y recordatorio automático 24h antes. Sin llamadas, sin planillas Excel.",
  },
  {
    icon: "plug",
    title: "Ecommerce + stock + contabilidad",
    desc: "Cada venta en tu tienda online actualiza el stock, genera el comprobante contable y notifica al equipo de preparación. Todo en simultáneo.",
  },
  {
    icon: "spark",
    title: "Reportes de ventas automáticos",
    desc: "Recibís un resumen de ventas, métricas clave y alertas de stock por WhatsApp o email todos los días. Sin abrir ni una planilla.",
  },
  {
    icon: "building",
    title: "CRM integrado para pymes",
    desc: "Seguimiento de clientes, pipeline de ventas y tareas del equipo en un solo lugar. Integrado con tu email, WhatsApp y formularios web.",
  },
];

export default function AutomatizacionesPage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <a href="/#servicios">Servicios</a>
            <span className="breadcrumb__sep">›</span>
            <span>Automatizaciones</span>
          </nav>
          <h1>Automatización de Procesos para Pymes en Argentina</h1>
          <p className="lead">
            Automatizamos los procesos repetitivos de tu pyme: WhatsApp, facturación,
            turnos, CRM e integraciones entre sistemas. Que tu equipo use el tiempo en
            lo que realmente importa.
          </p>
          <div className="hero-actions">
            <a href="/#contacto" className="btn btn--primary btn--lg">
              <Icon name="chat" size={18} /> Contame qué querés automatizar
            </a>
            <a href="/blog/automatizacion-para-pymes-argentina-2026" className="btn btn--ghost btn--lg">
              Ver casos reales →
            </a>
          </div>
        </div>
      </div>

      <section className="section">
        <SectionHead
          eyebrow="Casos de uso"
          title={<>¿Qué procesos podemos<br />automatizar en tu pyme?</>}
          sub="Desde WhatsApp hasta facturación AFIP. Si es repetitivo, lo automatizamos."
        />
        <div className="feature-grid">
          {useCases.map((u) => (
            <div className="feature-card" key={u.title}>
              <div className="feature-card__icon"><Icon name={u.icon} size={20} stroke={1.5} /></div>
              <h3>{u.title}</h3>
              <p>{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="two-col">
          <div>
            <SectionHead
              eyebrow="Cómo trabajamos"
              title={<>Del diagnóstico<br />al deploy.</>}
              sub="No vendemos soluciones genéricas. Estudiamos tu proceso, diseñamos el flujo y lo implementamos paso a paso."
            />
            <ul className="check-list">
              {[
                "Diagnóstico gratuito: mapeamos los procesos que más tiempo consumen",
                "Propuesta técnica: herramientas, arquitectura y cronograma",
                "Desarrollo iterativo: ves el flujo funcionar antes del lanzamiento",
                "Capacitación: tu equipo aprende a usar y monitorear la automatización",
                "Soporte continuo: ajustamos y mejoramos según el uso real",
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
              Desde USD 800
            </p>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 16 }}>
              Por flujo de automatización. El precio final depende de la complejidad del proceso y las integraciones necesarias.
            </p>
            <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 28 }}>
              El diagnóstico inicial es gratuito.
            </p>
            <a href="/#contacto" className="btn btn--primary" style={{ width: "100%", justifyContent: "center" }}>
              Diagnóstico gratuito
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead eyebrow="Preguntas frecuentes" title="Automatización para pymes" />
        <div style={{ maxWidth: 720, borderTop: "1px solid var(--line)" }}>
          {[
            { q: "¿Necesito saber de tecnología para usar una automatización?", a: "No. Diseñamos los flujos para que funcionen solos. Tu equipo solo ve el resultado: el lead registrado, la factura enviada, el turno confirmado. No hace falta interactuar con ningún sistema técnico." },
            { q: "¿Cuánto tiempo lleva implementar una automatización?", a: "Depende de la complejidad. Un flujo simple (como notificaciones automáticas por WhatsApp) puede estar listo en 1 semana. Integraciones más complejas (AFIP, CRM, multi-sistema) toman entre 3 y 6 semanas." },
            { q: "¿Qué pasa si algo falla en la automatización?", a: "Configuramos alertas y monitoreo para detectar errores antes de que te afecten. Además, los primeros 30 días post-lanzamiento incluyen soporte sin costo adicional." },
            { q: "¿Qué herramientas usan para automatizar?", a: "Según el caso usamos n8n, Make (Integromat), código personalizado en Node.js o Python, o la propia API de WhatsApp Business. Elegimos la herramienta según el proceso, no al revés." },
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
