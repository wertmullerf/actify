import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "WooCommerce vs Tiendanube en Argentina: ¿Cuál Elegir en 2026?",
  description:
    "Comparativa completa entre WooCommerce y Tiendanube para pymes argentinas. Pros, contras, costos y cuándo conviene cada opción en 2026.",
  alternates: { canonical: "/blog/woocommerce-vs-tiendanube-cual-elegir" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "WooCommerce vs Tiendanube en Argentina: ¿Cuál Elegir en 2026?",
  description: "Comparativa completa entre WooCommerce y Tiendanube para pymes argentinas.",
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
              <span>WooCommerce vs Tiendanube</span>
            </nav>
            <span className="article-cat">Ecommerce</span>
            <h1>WooCommerce vs Tiendanube: ¿Cuál Elegir para tu Tienda Online?</h1>
            <p className="article-intro">
              Dos de las plataformas más usadas por pymes argentinas para vender online.
              Acá te explicamos las diferencias reales — más allá del marketing — para que
              puedas tomar la mejor decisión para tu negocio en 2026.
            </p>
            <div className="article-meta">
              <span>Actify</span><span className="article-meta__dot" />
              <span>Mayo 2026</span><span className="article-meta__dot" />
              <span>9 min de lectura</span>
            </div>
          </header>

          <div className="blog-article-content">
            <h2>Comparativa directa: WooCommerce vs Tiendanube</h2>
            <table>
              <thead><tr><th>Criterio</th><th>WooCommerce</th><th>Tiendanube</th></tr></thead>
              <tbody>
                <tr><td>Costo inicial</td><td>USD 1.500 – 4.000 (desarrollo)</td><td>Gratis a USD 0 (setup)</td></tr>
                <tr><td>Costo mensual</td><td>USD 10–30 (solo hosting)</td><td>USD 29 – 99/mes</td></tr>
                <tr><td>Comisión por venta</td><td>0%</td><td>0% – 2% según plan</td></tr>
                <tr><td>Personalización</td><td>Ilimitada</td><td>Limitada a sus templates</td></tr>
                <tr><td>SEO</td><td>Avanzado y configurable</td><td>Básico</td></tr>
                <tr><td>Integraciones</td><td>Cualquier API o sistema</td><td>Integraciones del marketplace</td></tr>
                <tr><td>Facilidad de uso</td><td>Media (requiere aprendizaje)</td><td>Alta (muy intuitiva)</td></tr>
                <tr><td>Propiedad</td><td>100% tuya</td><td>Plataforma de terceros</td></tr>
              </tbody>
            </table>

            <h2>¿Cuándo conviene Tiendanube?</h2>
            <p>
              Tiendanube es la elección correcta cuando:
            </p>
            <ul>
              <li>Recién arrancás y querés testear el canal online sin invertir demasiado</li>
              <li>Tenés menos de 200 productos y no necesitás integraciones complejas</li>
              <li>No querés encargarte de hosting ni actualizaciones técnicas</li>
              <li>Tu negocio no depende de SEO orgánico para atraer clientes</li>
            </ul>
            <p>
              El modelo SaaS (software como servicio) de Tiendanube es cómodo: ellos se encargan
              del hosting, la seguridad y las actualizaciones. Vos solo vendés.
            </p>

            <h2>¿Cuándo conviene WooCommerce?</h2>
            <p>
              WooCommerce es la mejor opción para tu tienda online cuando:
            </p>
            <ul>
              <li>El volumen de ventas hace que las comisiones mensuales de Tiendanube sean costosas</li>
              <li>Necesitás integraciones con AFIP, tu sistema contable o tu CRM interno</li>
              <li>Querés posicionarte en Google con SEO avanzado para tus productos</li>
              <li>Tu tienda tiene funcionalidades únicas (alquiler, suscripciones, presupuestos)</li>
              <li>Querés diseño completamente personalizado que refleje tu marca</li>
            </ul>

            <h3>El argumento del costo total a largo plazo</h3>
            <p>
              Tiendanube puede parecer más barato al principio, pero hacé el cálculo a 3 años:
            </p>
            <ul>
              <li>Plan Evolution de Tiendanube: USD 49/mes × 36 meses = <strong>USD 1.764 + comisiones</strong></li>
              <li>WooCommerce con Actify: USD 2.000 (desarrollo) + USD 20/mes hosting × 36 = <strong>USD 2.720 total y sin comisiones</strong></li>
            </ul>
            <p>
              Si vendés USD 5.000/mes con una comisión del 1%, en 3 años pagás USD 1.800 solo
              en comisiones. WooCommerce se paga solo.
            </p>

            <h2>¿Y Shopify?</h2>
            <p>
              Shopify es excelente para marcas que venden internacionalmente o que necesitan
              una plataforma muy robusta. Para pymes argentinas que venden en el mercado local,
              tiene dos desventajas importantes: los planes en dólares son caros para el mercado
              argentino, y la integración con pasarelas locales (especialmente MercadoPago con
              cuotas sin interés) es más limitada que con WooCommerce.
            </p>

            <h2>Migraciones de Tiendanube a WooCommerce</h2>
            <p>
              Si ya tenés una tienda en Tiendanube y querés migrar, el proceso incluye:
            </p>
            <ul>
              <li>Exportación de productos, clientes y pedidos históricos</li>
              <li>Importación en WooCommerce con URLs mantenidas (para no perder SEO)</li>
              <li>Redirecciones 301 de las URLs antiguas a las nuevas</li>
              <li>Reconfiguración de pasarelas de pago y envíos</li>
              <li>Testing completo antes de hacer el switch del dominio</li>
            </ul>
            <p>
              Una migración bien hecha no pierde ni tráfico orgánico ni historial de clientes.
            </p>

            <div className="article-cta-box">
              <p>¿Necesitás ayuda para decidir entre WooCommerce y Tiendanube, o para migrar?</p>
              <a href="/#contacto" className="btn btn--primary">
                <Icon name="chat" size={16} /> Consultá sin cargo
              </a>
            </div>

            <h2>Conclusión</h2>
            <p>
              No hay una respuesta única para la pregunta de WooCommerce vs Tiendanube en Argentina.
              Si recién empezás o tenés un volumen chico de ventas, Tiendanube es la solución
              más práctica. Si ya facturás, necesitás integraciones o querés posicionarte en
              Google de verdad, WooCommerce con desarrollo profesional es la inversión correcta.
            </p>
          </div>
        </div>
      </InnerPageLayout>
    </>
  );
}
