'use client';

import { useEffect, useRef } from 'react';
import Icon from './Icon';
import { SectionHead } from './Services';

const steps = [
  { n: '01', title: 'Hablamos',    body: 'Un café virtual, sin compromiso. Te escuchamos, te damos feedback honesto.', chip: '30 min · Gratis',    icon: 'chat' },
  { n: '02', title: 'Construimos', body: 'Trabajamos en sprints semanales con avances visibles. Validás en tiempo real.', chip: 'Iteración semanal', icon: 'hammer' },
  { n: '03', title: 'Lanzamos',    body: 'Deploy, capacitación si hace falta, y 30 días de soporte.',                    chip: 'Soporte 30 días',   icon: 'rocket' },
];

function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      const line = lineRef.current;
      if (!el || !line) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.75;
      const end = vh * 0.25;
      const total = r.height + (start - end);
      const progress = Math.max(0, Math.min(1, (start - r.top) / total));
      line.style.height = `${progress * 100}%`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="proc-timeline" ref={ref}>
      <div className="proc-rail">
        <div className="proc-rail__fill" ref={lineRef} />
      </div>
      {steps.map((s) => (
        <div className="proc-step" key={s.n}>
          <div className="proc-dot">
            <span className="proc-dot__inner"><Icon name={s.icon} size={18} /></span>
          </div>
          <div className="proc-content">
            <div className="proc-num">{s.n}</div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <span className="proc-chip"><Icon name="check" size={12} /> {s.chip}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Process() {
  return (
    <section id="proceso" className="section">
      <SectionHead
        eyebrow="Proceso"
        title={<>Tres pasos. Cero<br />sorpresas en el medio.</>}
        sub="Trabajamos con visibilidad total. Sabés en qué andamos y por qué."
      />
      <ProcessTimeline />
    </section>
  );
}
