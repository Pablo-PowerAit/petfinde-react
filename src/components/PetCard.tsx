import { Link } from 'react-router-dom';
import type { Pet } from '../hooks/usePets';

interface Props { pet: Pet; editable?: boolean }

export function PetCard({ pet, editable = false }: Props) {
  const formattedDate = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short' }).format(new Date(`${pet.date}T12:00:00`));
  return (
    <article className="pet-card">
      <div className="pet-photo"><img src={pet.imageUrl} alt={`${pet.name}, ${pet.type.toLowerCase()} perdido`} loading="lazy" /><span className="pet-badge">✦ Se busca</span></div>
      <div className="pet-content"><div className="pet-card-top"><div><h3>{pet.name}</h3><p>{pet.type} · {pet.breed}</p></div><span className="pet-date">{formattedDate}</span></div><p className="pet-location">⌖ {pet.location.label}</p><p className="pet-description">{pet.description}</p><div className="pet-card-bottom">{editable ? <Link to={`/edit-pet/${pet.id}`} className="card-link">Editar reporte <span>↗</span></Link> : <a className="card-link" href={`tel:${pet.contactPhone.replace(/\D/g, '')}`}>Tengo información <span>↗</span></a>}</div></div>
    </article>
  );
}
