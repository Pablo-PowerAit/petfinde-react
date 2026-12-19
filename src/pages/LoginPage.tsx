import { Navigate } from 'react-router-dom';
import { LoginForm } from '../components/LoginForm';
import { useUser } from '../hooks/useUser';
import { Title, Body } from '../ui/Texts';

export function LoginPage() {
  const { user } = useUser();
  if (user) return <Navigate to="/me" replace />;
  return <section className="inner-page auth-page"><div className="container auth-grid"><div className="auth-intro"><span className="eyebrow">BIENVENIDO A PETFINDER</span><Title>Cuando nos unimos, <em>vuelven a casa.</em></Title><Body>Creá tu cuenta para publicar reportes y mantener tus datos de contacto al día.</Body><div className="auth-illustration"><span>✳</span><strong>Una comunidad de personas que cuidan.</strong><span>✳</span></div></div><LoginForm /></div></section>;
}
