import { Link } from 'react-router-dom';
import { MyDataForm } from '../components/MyDataForm';
import { useUser } from '../hooks/useUser';
import { Title, Body } from '../ui/Texts';

export function MyDataPage() {
  const { user } = useUser();
  if (!user) return <section className="inner-page"><div className="container narrow empty-state"><span>♡</span><Title>Tu espacio te espera</Title><Body>Ingresá para gestionar tus datos y tus reportes.</Body><Link className="button-link primary-link" to="/login">Ingresar <span>→</span></Link></div></section>;
  return <section className="inner-page"><div className="container narrow"><span className="eyebrow">MI CUENTA</span><Title>Mis datos</Title><Body>Mantené actualizada tu información para que puedan contactarte si alguien encuentra a tu mascota.</Body><MyDataForm /></div></section>;
}
