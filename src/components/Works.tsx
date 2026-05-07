'use client';

import { useRef } from 'react';
import Icon from './Icon';
import { SectionHead } from './Services';

const works = [
  { tag: 'Sistema interno',     title: 'Panel de operaciones',    client: 'Logística B2B',          color: 220 },
  { tag: 'E-commerce',          title: 'Tienda headless',          client: 'Marca de indumentaria',  color: 250 },
  { tag: 'Landing',             title: 'Lanzamiento de producto',  client: 'Startup fintech',         color: 200 },
  { tag: 'Automatización',      title: 'Onboarding de clientes',   client: 'Estudio contable',        color: 270 },
  { tag: 'Integración',         title: 'Sync CRM ↔ ERP',           client: 'Distribuidora',           color: 235 },
  { tag: 'Sitio institucional', title: 'Web corporativa',          client: 'Consultora legal',        color: 215 },
];

export default function Works() {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.7), behavior: 'smooth' });
  };

  return (
    <section id="trabajos" className="section">
      <div className="works-head">
        <SectionHead
          eyebrow="Trabajos"
          title={<>Algunos proyectos<br />que pusimos en producción.</>}
          sub="Capturas reales (en breve)."
        />
        <div className="works-nav">
          <button className="icon-btn" onClick={() => scroll(-1)} aria-label="Anterior">
            <Icon name="arrow-right" size={18} className="rot-180" />
          </button>
          <button className="icon-btn" onClick={() => scroll(1)} aria-label="Siguiente">
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>

      <div className="works-track" ref={ref}>
        {works.map((w, i) => (
          <a href="#" key={i} className="work-card">
            <div
              className="work-thumb"
              style={{
                background: `linear-gradient(135deg, oklch(0.96 0.02 ${w.color}), oklch(0.88 0.08 ${w.color}))`,
              }}
            >
              <div className="work-thumb__ph">
                <Icon name="layout" size={28} stroke={1.2} />
                <span>captura</span>
              </div>
              <div className="work-thumb__chip">{w.tag}</div>
            </div>
            <div className="work-meta">
              <h3>{w.title}</h3>
              <p>{w.client}</p>
              <span className="work-arrow"><Icon name="arrow-up-right" size={14} /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
