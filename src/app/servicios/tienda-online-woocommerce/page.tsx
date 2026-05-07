import type { Metadata } from "next";
import InnerPageLayout from "@/components/InnerPageLayout";
import { SectionHead } from "@/components/Services";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Tiendas Online con WooCommerce en Argentina",
  description:
    "Desarrollo de tiendas online profesionales con WooCommerce en Argentina. Personalización total, sin límites de productos. Pasarelas locales incluidas. Solicitá tu presupuesto.",
  alternates: { canonical: "/servicios/tienda-online-woocommerce" },
  openGraph: {
    title: "Tiendas Online con WooCommerce en Argentina | Actify",
    description:
      "Ecommerce a medida para pymes argentinas con WooCommerce. MercadoPago, Modo y Stripe incluidos.",
  },
};

const features = [
  { icon: "cart", title: "Sin límites de productos ni variantes", desc: "Vendé cientos o miles de productos con variantes de color, talle y precio. WooCommerce escala con tu negocio." },
  { icon: "plug", title: "Pasarelas de pago argentinas", desc: "Integramos MercadoPago, Modo, Stripe y transferencia bancaria. Tus clientes pagan como quieren." },
  { icon: "spark", title: "Stock automático", desc: "El inventario se descuenta solo con cada venta. Nunca más vender lo que no tenés." },
  { icon: "layout", title: "Diseño a medida de tu marca", desc: "No usamos temas comprados. Diseñamos la tienda desde cero para que sea única y refleje tu identidad." },
  { icon: "globe", title: "SEO para ecommerce", desc: "Páginas de producto optimizadas, URLs amigables, schema markup y sitemap automático para Google Shopping." },
  { icon: "code", title: "Panel de administración sencillo", desc: "Gestioná pedidos, clientes, cupones y reportes desde un panel intuitivo. Sin necesitar conocimientos técnicos." },
];

export default function TiendaOnlineWoocommercePage() {
  return (
    <InnerPageLayout>
      <div className="inner-hero">
        <div className="inner-hero__container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Inicio</a>
            <span className="breadcrumb__sep">›</span>
            <a href="/#servicios">Servicios</a>
            <span className="breadcrumb__sep">›</span>
            <span>Tiendas Online</span>
          </nav>
          <h1>Tiendas Online con WooCommerce en Argentina</h1>
          <p className="lead">
            Desarrollamos tiendas online profesionales para pymes argentinas con WooCommerce.
            Personalización total, pasarelas de pago locales y SEO incluido. Sin comisiones
            por venta. Presupuesto sin cargo.
          </p>
          <div className="hero-actions">
            <a href="/#contacto" className="btn btn--primary btn--lg">
              <Icon name="chat" size={18} /> Pedir presupuesto gratis
            </a>
            <a href="/blog/woocommerce-vs-tiendanube-cual-elegir" className="btn btn--ghost btn--lg">
              WooCommerce vs Tiendanube →
            </a>
          </div>
        </div>
      </div>

      <section className="section">
        <SectionHead
          eyebrow="Por qué WooCommerce"
          title={<>La tienda online que crece<br />con tu negocio.</>}
          sub="A diferencia de Tiendanube o Shopify, con WooCommerce sos dueño de tu plataforma y no pagás comisiones por venta."
        />
        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-card__icon"><Icon name={f.icon} size={20} stroke={1.5} /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead
          eyebrow="Comparativa"
          title="WooCommerce vs plataformas DIY"
          sub="Entendé cuándo conviene cada opción antes de decidir."
        />
        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Característica</th>
                <th>WooCommerce (con Actify)</th>
                <th>Tiendanube / Wix</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Comisión por venta</td><td>0%</td><td>Hasta 2% por venta</td></tr>
              <tr><td>Personalización</td><td>Total, sin límites</td><td>Limitada a su plataforma</td></tr>
              <tr><td>Integraciones</td><td>APIs, ERPs, CRMs, AFIP</td><td>Integraciones básicas</td></tr>
              <tr><td>SEO</td><td>Avanzado y configurable</td><td>Básico</td></tr>
              <tr><td>Costo mensual</td><td>Solo hosting (~USD 20/mes)</td><td>Desde USD 29/mes + comisiones</td></tr>
              <tr><td>Velocidad</td><td>Optimizable al máximo</td><td>Depende de la plataforma</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <SectionHead eyebrow="Preguntas frecuentes" title="Tiendas online WooCommerce" />
        <div style={{ maxWidth: 720, borderTop: "1px solid var(--line)" }}>
          {[
            { q: "¿Cuánto cuesta una tienda online con WooCommerce en Argentina?", a: "Una tienda profesional con WooCommerce arranca en USD 1.500 para hasta 50 productos. Tiendas más grandes con catálogo extenso y funcionalidades avanzadas se cotizan por separado. Siempre con detalle completo en el presupuesto." },
            { q: "¿Puedo vender con MercadoPago?", a: "Sí. Integramos MercadoPago, Modo, Stripe, transferencia bancaria y cualquier pasarela que uses actualmente. El proceso de pago queda dentro de tu tienda, sin redireccionamientos." },
            { q: "¿Qué pasa con el stock?", a: "WooCommerce gestiona el inventario automáticamente. Cuando se vende un producto, el stock se descuenta solo y podés configurar alertas cuando queda poco." },
            { q: "¿Puedo migrar desde Tiendanube?", a: "Sí. Migramos tu catálogo de productos, clientes y pedidos históricos desde Tiendanube, Shopify u otras plataformas. Sin perder datos ni historial de ventas." },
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
