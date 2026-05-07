'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#" className="logo">Actify<span className="logo-dot">.</span></a>
        <nav className="nav-links">
          <a href="#servicios">Servicios</a>
          <a href="#trabajos">Trabajos</a>
          <a href="#proceso">Proceso</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#contacto" className="btn btn--primary btn--sm">
          Hablemos <Icon name="arrow-right" size={14} />
        </a>
      </div>
    </header>
  );
}
