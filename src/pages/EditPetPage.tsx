import { Link, useParams } from 'react-router-dom';
import { ReportPet } from '../components/ReportPet';
import { usePets } from '../hooks/usePets';
import { useUser } from '../hooks/useUser';
import { Title, Body } from '../ui/Texts';

export function EditPetPage() {
  const { id } = useParams();
  const { getPet } = usePets();
  const { user } = useUser();
  const pet = id ? getPet(id) : undefined;
  if (!pet || pet.ownerEmail !== user?.email) return <section className="inner-page"><div className="container narrow empty-state"><span>⌕</span><Title>Reporte no disponible</Title><Body>No encontramos este reporte en tu cuenta.</Body><Link className="button-link primary-link" to="/my-pets">Ver mis mascotas <span>→</span></Link></div></section>;
  return <section className="inner-page"><div className="container report-container"><span className="eyebrow">ACTUALIZAR REPORTE</span><Title>Editar a {pet.name}</Title><Body>Actualizá los datos para que la comunidad pueda ayudarte mejor.</Body><ReportPet key={pet.id} pet={pet} /></div></section>;
}
