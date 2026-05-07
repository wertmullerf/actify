import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Cómo Hacer que tu Negocio Aparezca en Google en Argentina (Guía 2026)",
  description:
    "Guía paso a paso para posicionar tu negocio en Google en Argentina. SEO básico, Google My Business y tips para pymes sin presupuesto de marketing.",
  alternates: { canonical: "/blog/como-aparecer-en-google-mi-negocio-argentina" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Cómo Hacer que tu Negocio Aparezca en Google en Argentina (Guía 2026)",
  description: "Guía de SEO para pymes argentinas: Google My Business, meta tags y velocidad de carga.",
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
              <span>Aparecer en Google</span>
            </nav>
            <span className="article-cat">SEO</span>
            <h1>Cómo Hacer que tu Negocio Aparezca en Google en Argentina</h1>
            <p className="article-intro">
              La mayoría de los negocios argentinos en Google son encontrados por sus clientes
              antes de que el cliente sepa que existen. Si tu negocio no aparece en las primeras
              páginas de búsqueda, estás perdiendo clientes todos los días. Esta guía te explica
              cómo aparecer — sin pagar publicidad.
            </p>
            <div className="article-meta">
              <span>Actify</span><span className="article-meta__dot" />
              <span>Mayo 2026</span><span className="article-meta__dot" />
              <span>11 min de lectura</span>
            </div>
          </header>

          <div className="blog-article-content">
            <h2>Paso 1: Crear y optimizar Google My Business</h2>
            <p>
              Google My Business (ahora Google Business Profile) es gratuito y es lo primero
              que debés hacer. Cuando alguien busca &quot;tu servicio + ciudad&quot; en Google, el
              mapa con negocios locales aparece antes que los resultados orgánicos.
            </p>
            <p>Para optimizar tu perfil:</p>
            <ul>
              <li>Nombre completo y exacto del negocio</li>
              <li>Categoría principal correcta (hay cientos de categorías)</li>
              <li>Dirección física o área de servicio</li>
              <li>Teléfono y horario actualizados</li>
              <li>Al menos 10 fotos de calidad (interior, exterior, equipo, productos)</li>
              <li>Descripción con keywords de tu servicio y ciudad</li>
              <li>Responder a todas las reseñas (positivas y negativas)</li>
            </ul>

            <h2>Paso 2: Optimizar tu página web para Google</h2>

            <h3>Meta tags: el mínimo indispensable</h3>
            <p>
              Cada página de tu web debe tener un <code>&lt;title&gt;</code> único y descriptivo
              (máximo 60 caracteres) y un <code>&lt;meta description&gt;</code> que invite al click
              (máximo 155 caracteres). Si usás WordPress, el plugin Yoast SEO lo hace visualmente.
            </p>

            <h3>Una sola H1 por página</h3>
            <p>
              Google usa el H1 como la señal más fuerte del tema de una página. Debe incluir
              la keyword principal y debe haber exactamente uno por página.
            </p>

            <h3>Velocidad de carga</h3>
            <p>
              Google penaliza sitios lentos. Usá PageSpeed Insights para ver tu puntaje. Los
              problemas más comunes son imágenes sin comprimir, JavaScript bloqueante y
              hosting lento.
            </p>

            <h2>Paso 3: Crear contenido que responda búsquedas reales</h2>
            <p>
              El SEO orgánico funciona cuando tu web responde las preguntas que tu cliente
              ideal hace en Google. ¿Qué busca tu cliente antes de comprarte? Esas son las
              páginas y artículos que necesitás crear.
            </p>
            <p>Ejemplos para una pyme de diseño web:</p>
            <ul>
              <li>¿Cuánto cuesta una página web en Argentina?</li>
              <li>¿Cuánto tarda en estar lista una web?</li>
              <li>WooCommerce vs Tiendanube ¿cuál elegir?</li>
            </ul>
            <p>
              Cada artículo de blog que responde una de estas preguntas es una oportunidad
              de aparecer en Google sin pagar publicidad.
            </p>

            <h2>Paso 4: Conseguir backlinks locales</h2>
            <p>
              Los backlinks (links desde otros sitios hacia el tuyo) siguen siendo una señal
              importante para Google. Para pymes argentinas, las fuentes más accesibles son:
            </p>
            <ul>
              <li>Cámaras de comercio o asociaciones empresariales de tu ciudad</li>
              <li>Directorios locales (Páginas Amarillas, Infobae Negocios)</li>
              <li>Partners y proveedores que mencionan a sus clientes</li>
              <li>Medios locales de tu ciudad o industria</li>
            </ul>

            <h2>Paso 5: Enviar el sitemap a Google Search Console</h2>
            <p>
              Google Search Console es gratuito y te permite ver cómo Google indexa tu sitio.
              Para empezar:
            </p>
            <ol>
              <li>Crear cuenta en search.google.com/search-console</li>
              <li>Agregar tu propiedad (dominio)</li>
              <li>Verificar la propiedad (via DNS o meta tag)</li>
              <li>Enviar el sitemap.xml de tu sitio</li>
            </ol>
            <p>
              Search Console te muestra qué keywords generan impresiones y clicks, qué páginas
              tienen errores y cómo mejorar la indexación.
            </p>

            <h2>¿Cuánto tarda en funcionar el SEO?</h2>
            <p>
              El SEO orgánico no es inmediato. Para keywords locales con poca competencia
              (como &quot;diseño web en [tu ciudad]&quot;) podés ver resultados en 2–3 meses. Para keywords
              más competitivas, el proceso toma 6–12 meses.
            </p>
            <p>
              Lo importante es empezar. Cada mes que postergás el SEO es un mes que tu competencia
              te saca ventaja.
            </p>

            <div className="article-cta-box">
              <p>¿Querés que tu web empiece a posicionarse en Google? Lo hacemos por vos.</p>
              <a href="/#contacto" className="btn btn--primary">
                <Icon name="globe" size={16} /> Consultá sobre SEO
              </a>
            </div>
          </div>
        </div>
      </InnerPageLayout>
    </>
  );
}
