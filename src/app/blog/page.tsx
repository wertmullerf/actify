import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Blog — Desarrollo Web, Sistemas y Automatizaciones para Pymes",
  description:
    "Artículos sobre diseño web, tiendas online, automatización de procesos y sistemas a medida para pymes argentinas. Precios reales, comparativas y guías prácticas.",
  alternates: { canonical: "/blog" },
};

const posts = [
  {
    slug: "cuanto-cuesta-pagina-web-argentina-2026",
    cat: "Desarrollo Web",
    title: "¿Cuánto Cuesta una Página Web en Argentina en 2026? Precios Reales",
    excerpt: "Precios actualizados 2026 para diseño y desarrollo web en Argentina. Landing pages, tiendas online y sitios corporativos con desglose real de costos.",
    date: "Mayo 2026",
    readTime: "7 min",
  },
  {
    slug: "cuanto-cuesta-tienda-online-argentina",
    cat: "Ecommerce",
    title: "¿Cuánto Cuesta una Tienda Online en Argentina? Guía 2026",
    excerpt: "Comparativa de costos entre plataformas DIY (Tiendanube, Wix) y desarrollo profesional con WooCommerce. Precios reales en ARS y USD.",
    date: "Mayo 2026",
    readTime: "8 min",
  },
  {
    slug: "woocommerce-vs-tiendanube-cual-elegir",
    cat: "Ecommerce",
    title: "WooCommerce vs Tiendanube en Argentina: ¿Cuál Elegir en 2026?",
    excerpt: "Comparativa completa entre WooCommerce y Tiendanube para pymes argentinas. Pros, contras, costos y cuándo conviene cada opción.",
    date: "Mayo 2026",
    readTime: "9 min",
  },
  {
    slug: "automatizacion-para-pymes-argentina-2026",
    cat: "Automatizaciones",
    title: "Automatización de Procesos para Pymes en Argentina: 5 Casos Reales (2026)",
    excerpt: "Cómo automatizar WhatsApp, facturación, turnos y CRM en tu pyme argentina. Casos de uso reales con costos orientativos.",
    date: "Mayo 2026",
    readTime: "10 min",
  },
  {
    slug: "integracion-whatsapp-crm-pymes-argentina",
    cat: "Automatizaciones",
    title: "Cómo Integrar WhatsApp con tu CRM en Argentina: Guía para Pymes 2026",
    excerpt: "Conectá WhatsApp Business con tu CRM y automatizá el seguimiento de clientes. Guía práctica con herramientas y costos.",
    date: "Mayo 2026",
    readTime: "8 min",
  },
  {
    slug: "sistema-gestion-web-pequenas-empresas-argentina",
    cat: "Sistemas",
    title: "Sistema de Gestión Web para Pequeñas Empresas en Argentina: ¿Vale la Pena?",
    excerpt: "Cuándo una pequeña empresa argentina necesita un sistema de gestión propio. Ventajas del desarrollo a medida vs. software enlatado.",
    date: "Mayo 2026",
    readTime: "9 min",
  },
  {
    slug: "crm-a-medida-vs-salesforce-pymes-argentina",
    cat: "Sistemas",
    title: "CRM a Medida vs Salesforce / HubSpot para Pymes en Argentina: ¿Cuál Conviene?",
    excerpt: "Comparativa entre desarrollar un CRM propio y usar Salesforce o HubSpot en Argentina. Costos reales para pymes con menos de 50 empleados.",
    date: "Mayo 2026",
    readTime: "10 min",
  },
  {
    slug: "como-aparecer-en-google-mi-negocio-argentina",
    cat: "SEO",
    title: "Cómo Hacer que tu Negocio Aparezca en Google en Argentina (Guía 2026)",
    excerpt: "Guía paso a paso para posicionar tu negocio en Google en Argentina. SEO básico, Google My Business y tips para pymes sin presupuesto de marketing.",
    date: "Mayo 2026",
    readTime: "11 min",
  },
  {
    slug: "migrar-tiendanube-a-woocommerce-argentina",
    cat: "Ecommerce",
    title: "Cómo Migrar de Tiendanube a WooCommerce en Argentina (Guía Completa)",
    excerpt: "Paso a paso para migrar tu tienda de Tiendanube a WooCommerce en Argentina. Ventajas, proceso y costos del servicio de migración.",
    date: "Mayo 2026",
    readTime: "8 min",
  },
];

const catColors: Record<string, string> = {
  "Desarrollo Web": "#013BFF",
  "Ecommerce": "#7C3AED",
  "Automatizaciones": "#0891B2",
  "Sistemas": "#059669",
  "SEO": "#D97706",
};

export default function BlogPage() {
  return (
    <InnerPageLayout hideCta>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <span>Blog</span>
          </nav>
          <h1>Blog — Desarrollo Web y Sistemas para Pymes en Argentina</h1>
          <p className="lead">
            Artículos sobre diseño web, tiendas online, automatización de procesos
            y sistemas a medida para pymes argentinas. Sin rodeos.
          </p>
        </div>
      </div>

      <section className="section">
        <SectionHead
          eyebrow="Artículos"
          title="Todos los artículos"
        />
        <div className="blog-grid">
          {posts.map((post) => (
            <a href={`/blog/${post.slug}`} className="blog-card" key={post.slug}>
              <div className="blog-card__thumb">
                <Icon name="layout" size={36} stroke={1} />
              </div>
              <div className="blog-card__body">
                <span className="blog-card__cat" style={{ color: catColors[post.cat] || "var(--brand)" }}>
                  {post.cat}
                </span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <div className="blog-card__meta">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime} de lectura</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}
