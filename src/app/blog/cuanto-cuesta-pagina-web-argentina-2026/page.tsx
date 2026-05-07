import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "¿Cuánto Cuesta una Página Web en Argentina en 2026? Precios Reales",
  description:
    "Precios actualizados 2026 para diseño y desarrollo web en Argentina. Landing pages, tiendas online y sitios corporativos con desglose real de costos.",
  alternates: { canonical: "/blog/cuanto-cuesta-pagina-web-argentina-2026" },
  openGraph: {
    title: "¿Cuánto Cuesta una Página Web en Argentina en 2026?",
    description: "Precios reales de diseño web para pymes argentinas en 2026.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "¿Cuánto Cuesta una Página Web en Argentina en 2026? Precios Reales",
  description: "Precios actualizados 2026 para diseño y desarrollo web en Argentina.",
  author: { "@type": "Organization", name: "Actify" },
  datePublished: "2026-05-01",
  dateModified: "2026-05-01",
  publisher: { "@type": "Organization", name: "Actify" },
};

export default function ArticlePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InnerPageLayout hideCta>
        <div className="blog-article-wrap">
          <header className="blog-article-header">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <a href="/">Inicio</a><span className="breadcrumb__sep">›</span>
              <a href="/blog">Blog</a><span className="breadcrumb__sep">›</span>
              <span>¿Cuánto cuesta una página web?</span>
            </nav>
            <span className="article-cat">Desarrollo Web</span>
            <h1>¿Cuánto Cuesta una Página Web en Argentina en 2026?</h1>
            <p className="article-intro">
              Una de las preguntas más frecuentes de pymes y emprendedores argentinos es cuánto
              cuesta una página web profesional. La respuesta honesta: depende. Pero en esta guía
              te damos rangos reales para 2026, sin letra chica.
            </p>
            <div className="article-meta">
              <span>Actify</span>
              <span className="article-meta__dot" />
              <span>Mayo 2026</span>
              <span className="article-meta__dot" />
              <span>7 min de lectura</span>
            </div>
          </header>

          <div className="blog-article-content">
            <h2>Tabla de precios orientativos 2026</h2>
            <p>
              Antes de profundizar, aquí va la tabla resumen. Todos los precios están en USD
              como referencia — aceptamos pago en pesos al tipo de cambio del día.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Tipo de web</th>
                  <th>Precio orientativo (USD)</th>
                  <th>Tiempo de entrega</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Landing page básica</td><td>USD 600 – 1.200</td><td>1–2 semanas</td></tr>
                <tr><td>Sitio corporativo (pyme)</td><td>USD 900 – 2.500</td><td>2–4 semanas</td></tr>
                <tr><td>Tienda online (WooCommerce)</td><td>USD 1.500 – 4.000</td><td>3–6 semanas</td></tr>
                <tr><td>Sitio con blog y SEO avanzado</td><td>USD 1.500 – 3.500</td><td>3–5 semanas</td></tr>
                <tr><td>Portal web con login de usuarios</td><td>USD 4.000 – 10.000</td><td>6–12 semanas</td></tr>
              </tbody>
            </table>

            <h2>¿Qué determina el precio de una página web?</h2>
            <p>
              El costo de una página web para pymes en Argentina depende de varios factores.
              Acá te explicamos los principales:
            </p>

            <h3>1. Tipo y cantidad de páginas</h3>
            <p>
              Una landing page tiene una sola página con foco en la conversión. Un sitio
              corporativo puede tener entre 5 y 15 páginas (inicio, servicios, nosotros,
              blog, contacto). Más páginas = más tiempo de diseño y desarrollo = mayor costo.
            </p>

            <h3>2. Funcionalidades especiales</h3>
            <p>
              Formularios de contacto, carrito de compras, sistema de turnos, área de clientes,
              integración con CRM o pasarelas de pago — cada funcionalidad suma tiempo de desarrollo.
            </p>

            <h3>3. Diseño a medida vs. plantillas</h3>
            <p>
              Trabajar desde cero con un diseño único es más caro que adaptar una plantilla,
              pero el resultado es incomparablemente mejor en términos de marca y conversión.
            </p>

            <h3>4. SEO incluido o no</h3>
            <p>
              Un sitio que incluye SEO técnico completo (meta tags, schema markup, velocidad,
              configuración de Search Console) cuesta un 20–30% más, pero posiciona en Google
              desde el primer día.
            </p>

            <h2>Freelance vs. agencia: ¿cuál conviene?</h2>
            <p>
              Esta es una pregunta clave para pymes argentinas. Acá va la comparativa honesta:
            </p>
            <table>
              <thead>
                <tr><th>Criterio</th><th>Freelance / Equipo chico</th><th>Agencia grande</th></tr>
              </thead>
              <tbody>
                <tr><td>Precio</td><td>USD 600 – 4.000</td><td>USD 3.000 – 20.000</td></tr>
                <tr><td>Acceso al desarrollador</td><td>Directo</td><td>A través de account manager</td></tr>
                <tr><td>Velocidad</td><td>Alta (2–6 semanas)</td><td>Media–baja (4–16 semanas)</td></tr>
                <tr><td>Personalización</td><td>Alta</td><td>Alta pero más costosa</td></tr>
                <tr><td>Escalabilidad</td><td>Depende del equipo</td><td>Alta</td></tr>
              </tbody>
            </table>
            <p>
              Para la mayoría de las pymes argentinas, trabajar con un equipo chico y especializado
              como Actify ofrece la mejor relación calidad-precio: acceso directo, más velocidad
              y precios sin overhead de agencia.
            </p>

            <h2>¿Qué NO debería incluirse en el precio?</h2>
            <p>
              Hay cosas que <strong>no deberían estar incluidas</strong> en el precio de desarrollo web
              — y si te las cobran como parte del paquete sin detallarlas, es una señal de alerta:
            </p>
            <ul>
              <li><strong>Dominio (.com.ar o .com):</strong> costo anual de USD 10–25, va a nombre tuyo</li>
              <li><strong>Hosting:</strong> USD 10–30/mes, lo contrás vos con acceso total</li>
              <li><strong>Fotos de stock:</strong> se compran por separado (o usamos tus fotos)</li>
              <li><strong>Campañas publicitarias:</strong> no es parte del desarrollo web</li>
            </ul>

            <h2>¿Cuánto cuesta mantener una web en Argentina?</h2>
            <p>
              Una vez que el sitio está lanzado, los costos recurrentes típicos son:
            </p>
            <ul>
              <li>Hosting: USD 10–30/mes dependiendo del tráfico</li>
              <li>Dominio: USD 10–25/año</li>
              <li>Mantenimiento (actualizaciones, backups): USD 50–200/mes si contratás el servicio</li>
              <li>Cambios de contenido: cotización por hora o retainer mensual</li>
            </ul>

            <div className="article-cta-box">
              <p>¿Querés saber exactamente cuánto costaría la web de tu pyme?</p>
              <a href="/#contacto" className="btn btn--primary">
                <Icon name="chat" size={16} /> Pedí tu presupuesto sin cargo
              </a>
            </div>

            <h2>Preguntas frecuentes</h2>

            <h3>¿Cuánto cuesta una página web profesional en Argentina en 2026?</h3>
            <p>
              Una página web profesional para pymes en Argentina cuesta entre USD 900 y USD 2.500
              en 2026. El precio depende del número de páginas, funcionalidades incluidas y si
              el SEO técnico está incluido.
            </p>

            <h3>¿Puedo tener una web gratis o muy barata?</h3>
            <p>
              Existen herramientas como Wix o WordPress.com con planes gratis, pero tienen
              limitaciones importantes: publicidad en tu sitio, subdominio (tuempresa.wix.com),
              sin SEO real y sin personalización. Para un negocio profesional, no es recomendable.
            </p>

            <h3>¿Cuánto tarda en estar lista una página web?</h3>
            <p>
              Un sitio corporativo para pymes tarda entre 2 y 4 semanas. Una landing page puede
              estar lista en 7–10 días hábiles. Una tienda online toma entre 4 y 8 semanas
              dependiendo del catálogo.
            </p>

            <h2>Conclusión</h2>
            <p>
              El costo de una página web en Argentina en 2026 varía entre USD 600 (landing page
              básica) y USD 4.000+ (ecommerce completo). Lo más importante no es ir al precio
              más bajo, sino asegurarse de que el resultado posicione en Google, cargue rápido
              y convierta visitantes en clientes.
            </p>
            <p>
              Si querés un presupuesto detallado y sin cargo para tu proyecto, escribinos —
              te respondemos el mismo día.
            </p>
          </div>
        </div>

        {/* CTA section */}
        <div style={{ background: "var(--bg-soft)", borderTop: "1px solid var(--line)", padding: "64px var(--pad-x)" }}>
          <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 22, letterSpacing: "-.02em", margin: "0 0 8px" }}>
                ¿Listo para cotizar tu web?
              </p>
              <p style={{ color: "var(--muted)", margin: 0 }}>Respondemos el mismo día con un presupuesto sin cargo.</p>
            </div>
            <a href="/#contacto" className="btn btn--primary btn--lg">
              <Icon name="chat" size={18} /> Pedir presupuesto gratis
            </a>
          </div>
        </div>
      </InnerPageLayout>
    </>
  );
}
