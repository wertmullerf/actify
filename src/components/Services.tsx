import Icon from './Icon';

function SectionHead({
  eyebrow, title, sub, align = 'left',
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  align?: 'left' | 'center';
}) {
  return (
    <header className="section-head" data-align={align}>
      <span className="eyebrow">
        <span className="eyebrow-dot" />
        {eyebrow}
      </span>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </header>
  );
}

function ServiceCard({
  icon, title, desc, span, accent, big,
}: {
  icon: string;
  title: string;
  desc: string;
  span: string;
  accent?: boolean;
  big?: boolean;
}) {
  return (
    <article className={`svc-card ${big ? 'svc-card--big' : ''}`} style={{ gridColumn: span }}>
      {accent && <div className="svc-accent" aria-hidden="true" />}
      <div className="svc-card__head">
        <span className="svc-icon"><Icon name={icon} size={big ? 22 : 18} stroke={1.5} /></span>
        <h3 className="svc-title">{title}</h3>
      </div>
      <p className="svc-desc">{desc}</p>
      <span className="svc-arrow"><Icon name="arrow-up-right" size={16} /></span>
    </article>
  );
}

export default function Services() {
  return (
    <section id="servicios" className="section">
      <SectionHead
        eyebrow="Servicios"
        title={<>Diseño web, sistemas a medida<br />y automatización en un solo equipo.</>}
        sub="Desde una landing page hasta un sistema a medida — cobramos por valor, no por reuniones."
      />
      <div className="bento">
        <ServiceCard
          big accent icon="workflow" title="Desarrollo de Sistemas a Medida"
          desc="CRM, paneles de gestión y aplicaciones web para empresas argentinas. Stack moderno (Next.js, Postgres) y código que podés mantener. Sistema de gestión web para pequeñas empresas desde cero."
          span="span 6"
        />
        <ServiceCard
          icon="layout" title="Landing Pages para Publicidad"
          desc="Diseño + copy + deploy en 1–2 semanas. Optimizadas para Meta Ads y Google Ads."
          span="span 3"
        />
        <ServiceCard
          icon="building" title="Diseño Web para Pymes"
          desc="Página web profesional para tu empresa. CMS para editar sin depender de nadie."
          span="span 3"
        />
        <ServiceCard
          icon="cart" title="Tiendas Online con WooCommerce"
          desc="Ecommerce a medida para pymes argentinas. Pasarelas locales (MP, Modo, Stripe)."
          span="span 4"
        />
        <ServiceCard
          icon="spark" title="Automatización de Procesos"
          desc="WhatsApp, CRM, facturación, turnos. Que tu equipo deje de hacer lo repetitivo."
          span="span 4"
        />
        <ServiceCard
          icon="plug" title="Integraciones entre Plataformas"
          desc="APIs, webhooks, CRM, ERPs. Conectamos los sistemas que ya usás."
          span="span 4"
        />
      </div>
    </section>
  );
}

export { SectionHead };
