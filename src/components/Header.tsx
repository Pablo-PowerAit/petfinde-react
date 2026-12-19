import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useUser } from '../hooks/useUser';

export function Header() {
  const [open, setOpen] = useState(false);
  const { user } = useUser();
  const location = useLocation();
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close} aria-label="Petfinder, ir al inicio"><span className="brand-mark">✦</span><span>petfinder<span className="brand-dot">.</span></span></Link>
        <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}><span /><span /><span /></button>
        <nav id="site-nav" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Navegación principal" key={location.pathname}>
          <NavLink to="/" end onClick={close}>Inicio</NavLink>
          <NavLink to="/my-pets" onClick={close}>Mis mascotas</NavLink>
          <NavLink to="/me" onClick={close}>Mis datos</NavLink>
          <NavLink to={user ? '/me' : '/login'} onClick={close} className="nav-account">{user ? `Hola, ${user.name.split(' ')[0]}` : 'Ingresar'}</NavLink>
          <Link to="/report" className="header-cta" onClick={close}>+ Reportar mascota</Link>
        </nav>
      </div>
    </header>
  );
}
