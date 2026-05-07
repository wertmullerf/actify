import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Cómo Migrar de Tiendanube a WooCommerce en Argentina (Guía Completa)",
  description:
    "Paso a paso para migrar tu tienda de Tiendanube a WooCommerce en Argentina. Ventajas, proceso y costos del servicio de migración.",
  alternates: { canonical: "/blog/migrar-tiendanube-a-woocommerce-argentina" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Cómo Migrar de Tiendanube a WooCommerce en Argentina (Guía Completa)",
  description: "Guía paso a paso para migrar de Tiendanube a WooCommerce sin perder datos ni SEO.",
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
              <span>Migrar Tiendanube a WooCommerce</span>
            </nav>
            <span className="article-cat">Ecommerce</span>
            <h1>Cómo Migrar de Tiendanube a WooCommerce en Argentina</h1>
            <p className="article-intro">
              Cada vez más pymes argentinas migran de Tiendanube a WooCommerce cuando el volumen
              de ventas hace que las comisiones y limitaciones de la plataforma pesen más que su
              comodidad. Esta guía te explica el proceso completo sin que pierdas datos ni
              posicionamiento en Google.
            </p>
            <div className="article-meta">
              <span>Actify</span><span className="article-meta__dot" />
              <span>Mayo 2026</span><span className="article-meta__dot" />
              <span>8 min de lectura</span>
            </div>
          </header>

          <div className="blog-article-content">
            <h2>¿Cuándo tiene sentido migrar de Tiendanube a WooCommerce?</h2>
            <p>Las señales más comunes que vemos en nuestros clientes antes de migrar:</p>
            <ul>
              <li>Las comisiones mensuales de Tiendanube superan USD 50–100/mes</li>
              <li>Necesitás integraciones que Tiendanube no soporta (AFIP, ERPs, CRMs específicos)</li>
              <li>El diseño de la tienda no refleja la marca como querés</li>
              <li>El SEO está limitado por las restricciones de la plataforma</li>
              <li>Querés agregar funcionalidades que Tiendanube no tiene (suscripciones, alquiler, reservas)</li>
            </ul>

            <h2>Paso a paso: cómo migramos de Tiendanube a WooCommerce</h2>

            <h3>Paso 1: Auditoría y planificación</h3>
            <p>
              Antes de tocar nada, hacemos un relevamiento completo de tu tienda actual:
              cantidad de productos, variantes, clientes registrados, pedidos históricos, y
              las URLs actuales (para no perder el SEO).
            </p>

            <h3>Paso 2: Desarrollo del nuevo sitio en WooCommerce</h3>
            <p>
              Desarrollamos la nueva tienda en un dominio temporal (staging). Diseño a medida,
              configuración de pasarelas de pago y validación de todas las funcionalidades
              antes de publicar. El cliente aprueba todo antes del switch.
            </p>

            <h3>Paso 3: Migración de datos</h3>
            <p>Exportamos desde Tiendanube e importamos en WooCommerce:</p>
            <ul>
              <li>Catálogo de productos completo (imágenes, descripciones, variantes, precios)</li>
              <li>Base de datos de clientes (email, nombre, historial de compras)</li>
              <li>Pedidos históricos (para que el cliente pueda ver su historial)</li>
              <li>Páginas de contenido (políticas, quiénes somos, etc.)</li>
            </ul>

            <h3>Paso 4: Redirecciones 301 para SEO</h3>
            <p>
              Este paso es crítico. Tiendanube usa URLs como <code>/productos/nombre-del-producto</code>
              {" "}y WooCommerce usa <code>/shop/nombre-del-producto</code>. Sin redirecciones,
              Google pierde el rastreo de tus páginas y perdés el posicionamiento acumulado.
            </p>
            <p>
              Configuramos redirecciones 301 de cada URL antigua a la nueva para que Google
              transfiera el SEO sin perder nada.
            </p>

            <h3>Paso 5: Testing completo</h3>
            <p>
              Probamos el flujo de compra completo, todos los medios de pago, las notificaciones
              por email, la gestión de stock y los formularios. Solo publicamos cuando todo
              funciona perfectamente.
            </p>

            <h3>Paso 6: Switch del dominio</h3>
            <p>
              Cuando el nuevo sitio está aprobado, apuntamos el dominio a WooCommerce.
              La tienda anterior en Tiendanube queda en standby por 30 días por si necesitamos
              referencias.
            </p>

            <h2>¿Cuánto cuesta migrar de Tiendanube a WooCommerce?</h2>
            <table>
              <thead><tr><th>Tamaño de tienda</th><th>Costo migración (USD)</th><th>Tiempo</th></tr></thead>
              <tbody>
                <tr><td>Hasta 100 productos</td><td>USD 1.500 – 2.500</td><td>3–4 semanas</td></tr>
                <tr><td>100 – 500 productos</td><td>USD 2.500 – 4.000</td><td>4–6 semanas</td></tr>
                <tr><td>Más de 500 productos</td><td>USD 4.000 – 7.000</td><td>6–10 semanas</td></tr>
              </tbody>
            </table>
            <p>
              El precio incluye desarrollo de la nueva tienda, migración de datos, redirecciones
              SEO y 30 días de soporte post-migración.
            </p>

            <h2>¿Se pierde el SEO al migrar?</h2>
            <p>
              Con una migración bien hecha, no. Las redirecciones 301 transfieren el &quot;SEO juice&quot;
              de las URLs antiguas a las nuevas. En la práctica, puede haber una pequeña caída
              temporaria en el ranking mientras Google re-indexa, pero se recupera en 4–8 semanas.
            </p>
            <p>
              Una migración mal hecha (sin redirecciones) sí puede destruir el SEO acumulado.
              Por eso es importante hacerlo con alguien que entienda tanto de ecommerce como de SEO.
            </p>

            <div className="article-cta-box">
              <p>¿Estás pensando en migrar tu tienda de Tiendanube a WooCommerce?</p>
              <a href="/#contacto" className="btn btn--primary">
                <Icon name="cart" size={16} /> Consultá el proceso y los costos
              </a>
            </div>
          </div>
        </div>
      </InnerPageLayout>
    </>
  );
}
