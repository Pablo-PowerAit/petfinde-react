import { Link } from 'react-router-dom';
import { PetCard } from '../components/PetCard';
import { usePets } from '../hooks/usePets';
import { useUser } from '../hooks/useUser';
import { Title, Body } from '../ui/Texts';

export function MyPetsPage() {
  const { user } = useUser();
  const { pets } = usePets();
  const mine = pets.filter((pet) => pet.ownerEmail === user?.email);
  return <section className="inner-page"><div className="container"><div className="page-heading"><div><span className="eyebrow">MIS REPORTES</span><Title>Mis mascotas</Title><Body>Todos los reportes que publicaste, en un solo lugar.</Body></div>{user && <Link className="button-link primary-link" to="/report">+ Nuevo reporte</Link>}</div>{!user ? <div className="empty-state"><span>♡</span><h2>Ingresá para ver tus reportes</h2><p>Desde tu cuenta podés crear y editar publicaciones.</p><Link className="button-link primary-link" to="/login">Ingresar <span>→</span></Link></div> : mine.length ? <div className="pets-grid">{mine.map((pet) => <PetCard key={pet.id} pet={pet} editable />)}</div> : <div className="empty-state"><span>🐾</span><h2>Aún no publicaste mascotas</h2><p>Cuando crees un reporte, vas a verlo acá.</p><Link className="button-link primary-link" to="/report">Crear un reporte <span>↗</span></Link></div>}</div></section>;
}
