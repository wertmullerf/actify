'use client';

import { useState } from 'react';
import Icon from './Icon';
import { SectionHead } from './Services';

const faqs = [
  {
    q: '¿Cuánto cuesta un proyecto?',
    a: 'Depende del alcance. Una landing arranca en USD 600, un sistema a medida típicamente entre USD 4.000 y 15.000. Te pasamos un presupuesto con detalle después de la primera llamada — sin tarifas ocultas.',
  },
  {
    q: '¿Cuánto tarda?',
    a: 'Una landing: 1–2 semanas. Un sistema chico: 4–6 semanas. Trabajamos en sprints semanales, así que vas viendo avances todos los viernes.',
  },
  {
    q: '¿Qué stack usan?',
    a: 'Para web: Next.js, Astro o WordPress según el caso. Para sistemas: Next.js + Postgres + Vercel. Automatizaciones: n8n o código según volumen. Te dejamos todo en repos tuyos.',
  },
  {
    q: '¿Y si después necesito cambios?',
    a: 'Te cobramos por hora o armamos un retainer mensual chico. La idea es que el código quede mantenible, no que quedes atado a nosotros.',
  },
  {
    q: '¿Trabajan con clientes fuera de Argentina?',
    a: 'Sí. Facturamos en USD vía Deel o factura E. La mayoría de nuestros clientes están en LatAm, US y España.',
  },
  {
    q: '¿Firman NDA?',
    a: 'Sin problema. Si tenés un modelo o lo enviás vos, lo firmamos antes de la primera llamada.',
  },
];

function FAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={`faq-item ${open ? 'faq-item--open' : ''}`}>
      <button className="faq-q" onClick={onToggle} aria-expanded={open}>
        <span>{q}</span>
        <span className="faq-toggle">
          <Icon name={open ? 'minus' : 'plus'} size={18} />
        </span>
      </button>
      <div className="faq-a-wrap" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
        <div className="faq-a-inner">
          <p>{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="section">
      <div className="faq-grid">
        <SectionHead
          eyebrow="Preguntas"
          title={<>Lo que más<br />nos preguntan.</>}
          sub={<>¿No está la tuya? <a href="#contacto">Escribinos</a> y la respondemos.</>}
        />
        <div className="faq-list">
          {faqs.map((f, i) => (
            <FAQItem
              key={i}
              q={f.q}
              a={f.a}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
