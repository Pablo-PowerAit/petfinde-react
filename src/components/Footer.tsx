import { Link } from 'react-router-dom';

export function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><div><Link to="/" className="brand"><span className="brand-mark">✦</span><span>petfinder<span className="brand-dot">.</span></span></Link><p>Un pequeño gesto puede traerlos de vuelta a casa.</p></div><nav aria-label="Enlaces del pie de página"><Link to="/">Explorar mascotas</Link><Link to="/report">Reportar mascota</Link><Link to="/my-pets">Mis reportes</Link></nav><span className="footer-copy">© {new Date().getFullYear()} Petfinder</span></div></footer>;
}
