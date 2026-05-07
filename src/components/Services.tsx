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
        title={<>Todo lo que tu producto<br />necesita, en un mismo equipo.</>}
        sub="Desde una landing hasta un sistema a medida — cobramos por valor, no por reuniones."
      />
      <div className="bento">
        <ServiceCard
          big accent icon="workflow" title="Sistemas a medida"
          desc="Aplicaciones internas, dashboards, paneles de gestión. Stack moderno (Next.js, Postgres, etc.) y código que podés mantener."
          span="span 6"
        />
        <ServiceCard
          icon="layout" title="Landing pages"
          desc="Diseño + copy + deploy en 1–2 semanas. Optimizadas para convertir."
          span="span 3"
        />
        <ServiceCard
          icon="building" title="Sitios institucionales"
          desc="La cara online de tu empresa. CMS para que edites sin tocarnos."
          span="span 3"
        />
        <ServiceCard
          icon="cart" title="E-commerce"
          desc="Tiendao, Shopify o headless. Pasarelas locales (MP, Modo, Stripe)."
          span="span 4"
        />
        <ServiceCard
          icon="spark" title="Automatizaciones"
          desc="n8n, Make, Zapier o código. Que tu equipo deje de hacer lo aburrido."
          span="span 4"
        />
        <ServiceCard
          icon="plug" title="Integraciones"
          desc="APIs, webhooks, CRM, ERPs. Conectamos lo que ya tenés."
          span="span 4"
        />
      </div>
    </section>
  );
}

export { SectionHead };
