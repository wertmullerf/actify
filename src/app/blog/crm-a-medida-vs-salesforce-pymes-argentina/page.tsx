import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "CRM a Medida vs Salesforce / HubSpot para Pymes en Argentina: ¿Cuál Conviene?",
  description:
    "Comparativa entre desarrollar un CRM propio y usar Salesforce o HubSpot en Argentina. Costos reales, pros y contras para pymes con menos de 50 empleados.",
  alternates: { canonical: "/blog/crm-a-medida-vs-salesforce-pymes-argentina" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CRM a Medida vs Salesforce / HubSpot para Pymes en Argentina",
  description: "Comparativa de costos y funcionalidades entre CRM propio y plataformas genéricas para pymes argentinas.",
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
              <span>CRM a medida vs Salesforce</span>
            </nav>
            <span className="article-cat">Sistemas</span>
            <h1>CRM a Medida vs. Salesforce y HubSpot en Argentina: ¿Qué Conviene a tu Pyme?</h1>
            <p className="article-intro">
              Salesforce y HubSpot son excelentes herramientas — para empresas con el presupuesto
              y los procesos que las justifican. Para la mayoría de las pymes argentinas, un CRM
              a medida puede ser más eficiente y más barato a largo plazo. Acá van los números reales.
            </p>
            <div className="article-meta">
              <span>Actify</span><span className="article-meta__dot" />
              <span>Mayo 2026</span><span className="article-meta__dot" />
              <span>10 min de lectura</span>
            </div>
          </header>

          <div className="blog-article-content">
            <h2>Comparativa de costos a 3 años</h2>
            <table>
              <thead><tr><th>CRM</th><th>Costo mensual (USD)</th><th>Costo total 3 años</th><th>Usuarios incluidos</th></tr></thead>
              <tbody>
                <tr><td>HubSpot Starter</td><td>USD 50</td><td>USD 1.800</td><td>2</td></tr>
                <tr><td>HubSpot Professional</td><td>USD 800</td><td>USD 28.800</td><td>5</td></tr>
                <tr><td>Salesforce Essentials</td><td>USD 75/usuario</td><td>USD 13.500 (5 usuarios)</td><td>5</td></tr>
                <tr><td>CRM a medida con Actify</td><td>USD 20–50 (hosting)</td><td>USD 5.720–6.800 (desarrollo + hosting)</td><td>Ilimitados</td></tr>
              </tbody>
            </table>
            <p>
              <em>Nota: el CRM a medida incluye USD 5.000–6.000 de desarrollo inicial + USD 20–50/mes de hosting durante 3 años.</em>
            </p>

            <h2>¿Cuándo conviene HubSpot o Salesforce?</h2>
            <p>Elegir un CRM genérico tiene sentido cuando:</p>
            <ul>
              <li>Tu proceso de ventas es estándar y no tiene particularidades</li>
              <li>Necesitás estar funcionando esta semana (los CRM genéricos se implementan en días)</li>
              <li>Querés integraciones nativas con marketing (email marketing, landing pages, reportes)</li>
              <li>Tu equipo ya conoce la plataforma</li>
              <li>Tenés presupuesto para el plan que necesitás (no el plan básico limitado)</li>
            </ul>

            <h2>¿Cuándo conviene un CRM a medida para pymes argentinas?</h2>
            <p>Un CRM desarrollado a medida es la mejor opción cuando:</p>
            <ul>
              <li><strong>Tu proceso comercial es único:</strong> presupuestos complejos, seguimiento de obras, gestión de proyectos específicos de tu industria</li>
              <li><strong>Necesitás integraciones locales:</strong> AFIP, MercadoPago, WhatsApp Business API, sistemas contables argentinos</li>
              <li><strong>El equipo crece:</strong> Salesforce cobra por usuario; un CRM propio tiene usuarios ilimitados</li>
              <li><strong>Querés consolidar varios sistemas:</strong> el CRM puede incluir también stock, facturación, portal de clientes</li>
              <li><strong>El costo mensual del CRM genérico duele:</strong> pasado cierto volumen, el CRM propio se paga solo</li>
            </ul>

            <h3>El problema de los CRM genéricos para pymes argentinas</h3>
            <p>
              Más allá del precio, hay algo que pocas plataformas internacionales resuelven bien
              para el mercado local: las integraciones con sistemas argentinos.
            </p>
            <p>
              Conectar Salesforce con AFIP para facturación automática requiere desarrollo
              personalizado de todas formas. Lo mismo para WhatsApp Business API con el esquema
              de numeración local, o para MercadoPago con todas las modalidades de cuotas.
              Terminás pagando el CRM genérico <em>más</em> el desarrollo de integraciones.
            </p>

            <h2>¿Qué puede incluir un CRM a medida para pymes argentinas?</h2>
            <ul>
              <li>Gestión de contactos y empresas con historial completo</li>
              <li>Pipeline de ventas configurable por etapas de tu proceso</li>
              <li>Presupuestos y propuestas con seguimiento de aprobaciones</li>
              <li>Integración con WhatsApp Business (mensajes desde el CRM)</li>
              <li>Facturación automática integrada con AFIP</li>
              <li>Reportes de ventas, proyección y métricas de equipo</li>
              <li>App mobile (acceso desde el celular)</li>
              <li>Roles y permisos por usuario o área</li>
            </ul>

            <div className="article-cta-box">
              <p>¿Querés ver si un CRM a medida conviene para tu pyme? Te hacemos el análisis sin cargo.</p>
              <a href="/#contacto" className="btn btn--primary">
                <Icon name="building" size={16} /> Consulta gratuita
              </a>
            </div>

            <h2>Conclusión</h2>
            <p>
              Para pymes argentinas con equipos de hasta 15–20 personas y procesos específicos,
              un CRM a medida suele ser más barato que HubSpot o Salesforce a partir del tercer
              año de uso, y más eficiente desde el primer día porque está diseñado exactamente
              para como trabaja el equipo.
            </p>
            <p>
              Para equipos más chicos o procesos estándar, HubSpot Free o Starter puede ser
              suficiente sin invertir en desarrollo. Lo importante es no pagar de más por
              funciones que nunca vas a usar.
            </p>
          </div>
        </div>
      </InnerPageLayout>
    </>
  );
}
