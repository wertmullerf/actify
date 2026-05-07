export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#" className="logo">Actify<span className="logo-dot">.</span></a>
          <p>Software que hace crecer tu negocio. Desde Buenos Aires, para LatAm y el mundo.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Servicios</h4>
            <a href="#">Landing pages</a>
            <a href="#">Sistemas a medida</a>
            <a href="#">Automatizaciones</a>
            <a href="#">E-commerce</a>
          </div>
          <div>
            <h4>Empresa</h4>
            <a href="#">Trabajos</a>
            <a href="#">Proceso</a>
            <a href="#">FAQ</a>
          </div>
          <div>
            <h4>Contacto</h4>
            <a href="#">WhatsApp</a>
            <a href="mailto:hola@actify.dev">hola@actify.dev</a>
            <a href="#">Agendar llamada</a>
          </div>
        </div>
      </div>
      <div className="footer-base">
        <span>© 2026 Actify</span>
        <span>Hecho con cuidado, no con prisa.</span>
      </div>
    </footer>
  );
}
