import { Link } from 'react-router-dom';
import { ReportPet } from '../components/ReportPet';
import { useUser } from '../hooks/useUser';
import { Title, Body } from '../ui/Texts';

export function ReportPage() {
  const { user } = useUser();
  return <section className="inner-page"><div className="container report-container"><span className="eyebrow">EMPECEMOS LA BÚSQUEDA</span><Title>Reportar mascota</Title><Body>Cuantos más detalles compartas, más fácil será reconocerla.</Body>{user ? <ReportPet /> : <div className="form-panel login-prompt"><h2>Primero, ingresá a tu cuenta</h2><p>Así podremos asociar el reporte a tus datos de contacto.</p><Link className="button-link primary-link" to="/login">Ingresar o crear cuenta <span>→</span></Link></div>}</div></section>;
}
