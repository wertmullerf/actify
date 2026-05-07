import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "¿Cuánto Cuesta una Tienda Online en Argentina? Guía 2026",
  description:
    "Comparativa de costos entre plataformas DIY (Tiendanube, Wix) y desarrollo profesional con WooCommerce. Precios reales en ARS y USD para 2026.",
  alternates: { canonical: "/blog/cuanto-cuesta-tienda-online-argentina" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "¿Cuánto Cuesta una Tienda Online en Argentina? Guía 2026",
  description: "Comparativa de costos entre plataformas DIY y desarrollo profesional con WooCommerce.",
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
              <span>¿Cuánto cuesta una tienda online?</span>
            </nav>
            <span className="article-cat">Ecommerce</span>
            <h1>¿Cuánto Cuesta una Tienda Online en Argentina?</h1>
            <p className="article-intro">
              Guía completa 2026 con los precios reales de crear una tienda online en Argentina,
              desde las opciones más económicas hasta el desarrollo profesional con WooCommerce.
            </p>
            <div className="article-meta">
              <span>Actify</span><span className="article-meta__dot" />
              <span>Mayo 2026</span><span className="article-meta__dot" />
              <span>8 min de lectura</span>
            </div>
          </header>

          <div className="blog-article-content">
            <h2>Resumen de costos por opción</h2>
            <table>
              <thead><tr><th>Opción</th><th>Costo inicial</th><th>Costo mensual</th><th>Comisión</th></tr></thead>
              <tbody>
                <tr><td>Tiendanube (plan básico)</td><td>$0</td><td>USD 29</td><td>2%</td></tr>
                <tr><td>Tiendanube (plan Evolution)</td><td>$0</td><td>USD 49</td><td>0%</td></tr>
                <tr><td>Shopify (básico)</td><td>$0</td><td>USD 29</td><td>2%</td></tr>
                <tr><td>WooCommerce profesional</td><td>USD 1.500–4.000</td><td>USD 10–30</td><td>0%</td></tr>
              </tbody>
            </table>

            <h2>¿Cuándo conviene cada opción?</h2>

            <h3>Tiendanube o Wix: para empezar rápido</h3>
            <p>
              Las plataformas SaaS son ideales si necesitás estar online esta semana y no querés
              invertir en desarrollo. La desventaja: son alquiladas, tienen límites de
              personalización y las comisiones se acumulan con el tiempo.
            </p>

            <h3>WooCommerce: para pymes que venden en serio</h3>
            <p>
              Una tienda online con WooCommerce en Argentina cuesta entre <strong>USD 1.500 y USD 4.000</strong>
              {" "}según la cantidad de productos, funcionalidades y nivel de personalización. Es una
              inversión única sin comisiones mensuales y con control total sobre el diseño y SEO.
            </p>

            <h2>Costos ocultos que nadie te cuenta</h2>
            <ul>
              <li><strong>Fotos de productos:</strong> necesitás fotos profesionales para vender bien. Presupuestá USD 200–500</li>
              <li><strong>Copywriting:</strong> los textos de producto importan para el SEO y las conversiones</li>
              <li><strong>Integración con AFIP:</strong> si emitís facturas, necesitás configurar la integración (incluida en nuestros proyectos)</li>
              <li><strong>Certificado SSL:</strong> incluido en todos los hostings modernos, pero verificá</li>
              <li><strong>Carga del catálogo:</strong> subir 500 productos lleva tiempo, puede cobrarse aparte</li>
            </ul>

            <h2>¿Qué incluye una tienda online profesional con Actify?</h2>
            <ul>
              <li>Diseño a medida de tu marca</li>
              <li>Catálogo de productos sin límite con variantes</li>
              <li>MercadoPago, Modo y Stripe integrados</li>
              <li>Gestión de stock automática</li>
              <li>SEO técnico para productos (schema, sitemap, URLs amigables)</li>
              <li>Panel de administración de pedidos</li>
              <li>Integración con AFIP para facturación automática (opcional)</li>
              <li>30 días de soporte post-lanzamiento</li>
            </ul>

            <div className="article-cta-box">
              <p>¿Querés saber cuánto costaría tu tienda online específicamente?</p>
              <a href="/#contacto" className="btn btn--primary">
                <Icon name="chat" size={16} /> Pedí presupuesto sin cargo
              </a>
            </div>

            <h2>Conclusión</h2>
            <p>
              El costo de una tienda online en Argentina en 2026 varía entre cero (con plataformas
              SaaS) y USD 4.000+ con desarrollo profesional. La clave es entender qué necesita tu
              negocio: si vas a vender 10 productos con poco tráfico, Tiendanube es suficiente.
              Si ya tenés un negocio real con volumen de ventas, WooCommerce se paga solo en menos
              de un año.
            </p>
          </div>
        </div>
      </InnerPageLayout>
    </>
  );
}
