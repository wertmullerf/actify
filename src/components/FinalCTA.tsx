import Icon from './Icon';

function Orb({ size = 240, hue = 230, style = {}, intensity = 'subtle' }: {
  size?: number; hue?: number; style?: React.CSSProperties; intensity?: string;
}) {
  if (intensity === 'none') return null;
  const opacity = intensity === 'strong' ? 0.9 : 0.55;
  const blur = intensity === 'strong' ? 40 : 60;
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute', width: size, height: size, borderRadius: '50%',
        filter: `blur(${blur}px)`, opacity, pointerEvents: 'none',
        background: `radial-gradient(circle at 30% 30%, oklch(0.85 0.18 ${hue}), oklch(0.55 0.25 ${hue}) 50%, transparent 75%)`,
        ...style,
      }}
    />
  );
}

function GlassSphere({ size = 110, style = {} }: { size?: number; style?: React.CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute', width: size, height: size, borderRadius: '50%',
        background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,.95), rgba(220,230,255,.65) 35%, rgba(1,59,255,.85) 80%)',
        boxShadow: 'inset -8px -10px 30px rgba(1,30,120,.55), inset 6px 8px 20px rgba(255,255,255,.5), 0 30px 60px -20px rgba(1,59,255,.45)',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <div style={{
        position: 'absolute', top: '10%', left: '20%', width: '30%', height: '20%',
        borderRadius: '50%', background: 'rgba(255,255,255,.85)', filter: 'blur(4px)',
      }} />
    </div>
  );
}

export default function FinalCTA() {
  return (
    <section id="contacto" className="section section--cta">
      <div className="cta-card">
        <Orb size={460} hue={235} style={{ top: -180, right: -120 }} />
        <Orb size={300} hue={210} style={{ bottom: -120, left: -80 }} />
        <GlassSphere size={110} style={{ top: 40, right: 60, transform: 'rotate(-15deg)' }} />

        <div className="cta-card__inner">
          <span className="cta-eyebrow">
            <span className="eyebrow-dot eyebrow-dot--white" />
            Listos cuando vos quieras
          </span>
          <h2 className="cta-title">Contanos qué estás<br />construyendo.</h2>
          <p className="cta-sub">
            Te respondemos hoy. La primera llamada es gratis y, si no encajamos,
            te dejamos un par de recomendaciones igual.
          </p>
          <div className="cta-actions">
            <a href="#" className="btn btn--white btn--lg">
              <Icon name="wa" size={20} /> Hablar por WhatsApp
            </a>
            <a href="#" className="btn btn--ghost-white btn--lg">
              <Icon name="calendar" size={18} /> Agendar 30 min
            </a>
          </div>
          <div className="cta-meta">
            <span><Icon name="check" size={14} /> Respuesta en el día</span>
            <span><Icon name="check" size={14} /> Sin compromiso</span>
            <span><Icon name="check" size={14} /> Presupuesto con detalle</span>
          </div>
        </div>
      </div>
    </section>
  );
}
