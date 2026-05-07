import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Diseño Web para Pymes en Argentina",
  description:
    "Diseño web profesional para pymes y pequeñas empresas en Argentina. Páginas rápidas, mobile-first y optimizadas para Google. Presupuesto sin cargo.",
  alternates: { canonical: "/servicios/diseno-web-pymes" },
  openGraph: {
    title: "Diseño Web para Pymes en Argentina | Actify",
    description:
      "Diseño web profesional para pymes y pequeñas empresas en Argentina. Páginas rápidas, mobile-first y optimizadas para Google.",
  },
};

const features = [
  {
    icon: "layout",
    title: "Mobile-first desde el día uno",
    desc: "Más del 70% de las búsquedas locales se hacen desde el celular. Diseñamos pensando primero en el móvil y escalamos al escritorio.",
  },
  {
    icon: "spark",
    title: "Carga rápida en Google",
    desc: "Optimizamos Core Web Vitals, comprimimos imágenes en WebP y usamos fuentes del sistema para que tu web cargue en menos de 2 segundos.",
  },
  {
    icon: "code",
    title: "CMS para editar sin depender de nosotros",
    desc: "Integramos un panel de administración para que vos o tu equipo puedan actualizar textos, imágenes y productos sin tocar código.",
  },
  {
    icon: "globe",
    title: "SEO técnico incluido",
    desc: "Meta tags, schema markup, sitemap.xml y configuración de Google Search Console. Tu web lista para posicionarse en Google desde el día del lanzamiento.",
  },
  {
    icon: "check",
    title: "Diseño a medida, no plantillas",
    desc: "Cada web que construimos es única. Sin temas comprados ni diseños de stock — trabajamos desde el brief hasta el pixel final.",
  },
  {
    icon: "rocket",
    title: "Deploy y hosting incluidos",
    desc: "Nos encargamos de dominio, hosting, certificado SSL y deploy. Vos solo tenés que aprobar el diseño.",
  },
];

export default function DisenoWebPymesPage() {
  return (
    <InnerPageLayout>
      {/* Hero */}
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <span>Diseño Web para Pymes</span>
          </nav>
          <h1>Diseño Web para Pymes en Argentina</h1>
          <p className="lead">
            Tu página web es la primera impresión de tu negocio. Construimos sitios
            profesionales para pymes argentinas: rápidos, mobile-first y optimizados
            para aparecer en Google. Presupuesto sin cargo.
          </p>
          <div className="hero-actions">
            <a href="/#contacto" className="btn btn--primary btn--lg">
              <Icon name="chat" size={18} /> Pedir presupuesto gratis
            </a>
            <a href="/precios" className="btn btn--ghost btn--lg">
              Ver precios orientativos
            </a>
          </div>
        </div>
      </div>

      {/* Features */}
      <section className="section">
        <SectionHead
          eyebrow="Qué incluye"
          title={<>Una web profesional para<br />tu pyme, sin letra chica.</>}
          sub="Diseño, desarrollo, SEO técnico, CMS y deploy. Todo en uno."
        />
        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-card__icon">
                <Icon name={f.icon} size={20} stroke={1.5} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="two-col">
          <div>
            <SectionHead
              eyebrow="Por qué elegirnos"
              title={<>Diseño web profesional<br />sin precios de agencia.</>}
              sub="Trabajamos con pymes argentinas hace años. Sabemos que cada peso importa y que necesitás resultados, no promesas."
            />
            <ul className="check-list">
              <li>
                <span className="check-list__icon"><Icon name="check" size={11} /></span>
                Diseño web para pymes argentina a precio justo — sin cargos ocultos
              </li>
              <li>
                <span className="check-list__icon"><Icon name="check" size={11} /></span>
                Entrega en 2 a 4 semanas, con avances visibles cada semana
              </li>
              <li>
                <span className="check-list__icon"><Icon name="check" size={11} /></span>
                Acceso directo al equipo — sin intermediarios ni project managers
              </li>
              <li>
                <span className="check-list__icon"><Icon name="check" size={11} /></span>
                Página web para empresas argentina optimizada desde el día uno
              </li>
              <li>
                <span className="check-list__icon"><Icon name="check" size={11} /></span>
                30 días de soporte post-lanzamiento sin costo adicional
              </li>
            </ul>
          </div>
          <div style={{
            background: "var(--bg-soft)", border: "1px solid var(--line)",
            borderRadius: "var(--radius-xl)", padding: "40px",
          }}>
            <p style={{ fontSize: 14, color: "var(--muted-2)", marginBottom: 8, textTransform: "uppercase", letterSpacing: ".06em", fontWeight: 500 }}>
              Precio orientativo
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 36, letterSpacing: "-.03em", color: "var(--brand)", margin: "0 0 6px" }}>
              Desde USD 900
            </p>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
              Sitio corporativo con hasta 6 secciones, CMS y SEO técnico incluido.
            </p>
            <a href="/#contacto" className="btn btn--primary" style={{ width: "100%", justifyContent: "center" }}>
              Consultá sin compromiso
            </a>
          </div>
        </div>
      </section>

      {/* FAQ local */}
      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead eyebrow="Preguntas frecuentes" title="Diseño web para pymes" />
        <div style={{ maxWidth: 720, borderTop: "1px solid var(--line)" }}>
          {[
            { q: "¿Cuánto cuesta una página web para pymes en Argentina?", a: "El precio depende del alcance. Un sitio corporativo básico arranca en USD 900, mientras que uno más completo con blog, galería y formularios puede llegar a USD 2.500. Te enviamos un presupuesto detallado sin cargo luego de la primera llamada." },
            { q: "¿Cuánto tarda el desarrollo de una web para pymes?", a: "Entre 2 y 4 semanas. Trabajamos en sprints semanales para que veas el avance en tiempo real y puedas darnos feedback antes del lanzamiento." },
            { q: "¿Necesito saber de tecnología para manejar mi web?", a: "No. Integramos un CMS sencillo (WordPress o Sanity según el caso) para que puedas actualizar textos e imágenes sin tocar código. Te capacitamos antes de hacer el handoff." },
            { q: "¿El SEO está incluido?", a: "Sí. Configuramos meta tags, schema markup, sitemap.xml, velocidad de carga y Google Search Console. Lo técnico queda listo desde el día uno." },
          ].map((item) => (
            <div key={item.q} style={{ borderBottom: "1px solid var(--line)", padding: "22px 0" }}>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 17, margin: "0 0 8px", letterSpacing: "-.01em" }}>
                {item.q}
              </p>
              <p style={{ color: "var(--muted)", fontSize: 15, margin: 0 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
