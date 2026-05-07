export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="/" className="logo">Actify<span className="logo-dot">.</span></a>
          <p>Desarrollo web, sistemas a medida y automatizaciones para pymes en Argentina.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Servicios</h4>
            <a href="/servicios/landing-page">Landing Pages</a>
            <a href="/servicios/diseno-web-pymes">Diseño Web para Pymes</a>
            <a href="/servicios/tienda-online-woocommerce">Tiendas Online</a>
            <a href="/servicios/automatizaciones">Automatizaciones</a>
            <a href="/servicios/sistemas-a-medida">Sistemas a Medida</a>
            <a href="/servicios/desarrollo-medida">Desarrollo a Medida</a>
          </div>
          <div>
            <h4>Empresa</h4>
            <a href="/#trabajos">Portfolio</a>
            <a href="/#proceso">Proceso</a>
            <a href="/precios">Precios</a>
            <a href="/blog">Blog</a>
            <a href="/#faq">FAQ</a>
          </div>
          <div>
            <h4>Contacto</h4>
            <a href="https://wa.me/54TU-TELEFONO" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="mailto:hola@actify.dev">hola@actify.dev</a>
            <a href="/#contacto">Agendar llamada</a>
          </div>
        </div>
      </div>
      <div className="footer-base">
        <span>© 2026 Actify · Buenos Aires, Argentina</span>
        <span>Hecho con cuidado, no con prisa.</span>
      </div>
    </footer>
  );
}
