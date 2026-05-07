import Icon from './Icon';

// W=640 puts the right column (x=480) at 75%, so 25%-wide cards end at 100% exactly
const W = 640, H = 480;

const nodes = [
  { id: 'trigger', x: 60,  y: 100, label: 'Trigger',        icon: 'spark',    kind: 'start' },
  { id: 'form',    x: 60,  y: 230, label: 'Formulario',     icon: 'layout',   kind: '' },
  { id: 'db',      x: 60,  y: 360, label: 'Base de datos',  icon: 'code',     kind: '' },
  { id: 'ai',      x: 280, y: 165, label: 'IA · Clasificar',icon: 'workflow', kind: 'core' },
  { id: 'router',  x: 280, y: 295, label: 'Router',         icon: 'plug',     kind: '' },
  { id: 'crm',     x: 480, y: 100, label: 'CRM',            icon: 'building', kind: '' },
  { id: 'wa',      x: 480, y: 230, label: 'WhatsApp',       icon: 'wa',       kind: '' },
  { id: 'mail',    x: 480, y: 360, label: 'Email',          icon: 'chat',     kind: '' },
];

const edges = [
  ['trigger', 'ai'], ['form', 'ai'], ['db', 'router'],
  ['ai', 'crm'], ['ai', 'wa'], ['router', 'wa'], ['router', 'mail'],
];

const byId = Object.fromEntries(nodes.map(n => [n.id, n]));

function edgePath(a: typeof nodes[0], b: typeof nodes[0]) {
  const x1 = a.x + 70, y1 = a.y + 22;
  const x2 = b.x,       y2 = b.y + 22;
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

function NodeGraph() {
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: `${W}/${H}` }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="line-grad" x1="0" x2="1">
            <stop offset="0%"   stopColor="var(--brand)" stopOpacity="0.15" />
            <stop offset="50%"  stopColor="var(--brand)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--brand)" stopOpacity="0.15" />
          </linearGradient>
          <filter id="soft-glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {edges.map(([a, b], i) => {
          const A = byId[a], B = byId[b];
          const d = edgePath(A, B);
          return (
            <g key={i}>
              <path
                d={d}
                stroke="url(#line-grad)"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="380"
                strokeDashoffset="380"
                style={{ animation: `draw 1.4s ${i * 0.15}s cubic-bezier(.2,.8,.2,1) forwards` }}
              />
              <circle r="3.5" fill="var(--brand)" filter="url(#soft-glow)" opacity="0">
                <animateMotion
                  dur={`${2.8 + i * 0.2}s`}
                  repeatCount="indefinite"
                  begin={`${1.4 + i * 0.25}s`}
                  path={d}
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.9;1"
                  dur={`${2.8 + i * 0.2}s`}
                  repeatCount="indefinite"
                  begin={`${1.4 + i * 0.25}s`}
                />
              </circle>
            </g>
          );
        })}
      </svg>

      {nodes.map((n, i) => (
        <div
          key={n.id}
          style={{
            position: 'absolute',
            left: `${(n.x / W) * 100}%`,
            top: `${(n.y / H) * 100}%`,
            width: `${(140 / W) * 100}%`,
            animation: `nodeIn .55s ${0.1 + i * 0.08}s cubic-bezier(.2,.8,.2,1) backwards`,
          }}
        >
          <div className={`ag-card ${n.kind === 'core' ? 'ag-card--core' : ''}`}>
            <span className="ag-icon"><Icon name={n.icon} size={14} stroke={1.7} /></span>
            <span className="ag-label">{n.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Orb({ size = 240, hue = 230, style = {} }: { size?: number; hue?: number; style?: React.CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute', width: size, height: size, borderRadius: '50%',
        filter: 'blur(60px)', opacity: 0.55, pointerEvents: 'none',
        background: `radial-gradient(circle at 30% 30%, oklch(0.85 0.18 ${hue}), oklch(0.55 0.25 ${hue}) 50%, transparent 75%)`,
        ...style,
      }}
    />
  );
}


export default function Hero() {
  return (
    <div className="hero-wrap">
      <Orb size={620} hue={232} style={{ top: -200, right: -80 }} />
      <Orb size={420} hue={215} style={{ bottom: -180, left: -100 }} />

      <section className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 12px 6px 8px', borderRadius: 999,
            background: 'rgba(1,59,255,.06)', border: '1px solid rgba(1,59,255,.15)',
            fontSize: 13, color: 'var(--brand)', fontWeight: 500,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: 999, background: 'var(--brand)',
              boxShadow: '0 0 0 4px rgba(1,59,255,.15)',
            }} />
            Equipo disponible · respondemos en el día
          </div>

          <h1 className="hero-title">
            Desarrollo Web y Sistemas<br />
            <span className="grad-text">para Pymes en Argentina</span>.
          </h1>

          <p className="hero-sub">
            Somos un equipo chico, profesional y cercano. Diseñamos webs para pymes,
            construimos sistemas a medida y automatizamos procesos — sin precios de
            agencia ni reuniones eternas.
          </p>

          <div className="hero-actions">
            <a href="#contacto" className="btn btn--primary btn--lg">
              <Icon name="chat" size={18} /> Hablemos
            </a>
            <a href="#contacto" className="btn btn--ghost btn--lg">
              <Icon name="calendar" size={16} /> Agendar llamada
            </a>
          </div>

          <div className="hero-trust">
            <div className="hero-avatars" aria-hidden="true">
              <span style={{ background: 'linear-gradient(135deg,#7aa3ff,#013BFF)' }} />
              <span style={{ background: 'linear-gradient(135deg,#a8b9ff,#3a5fff)' }} />
              <span style={{ background: 'linear-gradient(135deg,#cfd9ff,#5d7dff)' }} />
            </div>
            <span>+30 proyectos entregados · respuesta en el día</span>
          </div>
        </div>

        <div className="hero-visual">
          <NodeGraph />
        </div>
      </div>
      </section>
    </div>
  );
}
