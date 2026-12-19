import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePets, type Pet, type PetInput, type Location } from '../hooks/usePets';
import { useUser } from '../hooks/useUser';
import { Button } from '../ui/Button';
import { Map } from '../ui/Map';
import { TextField } from '../ui/TextField';

interface Props { pet?: Pet }

export function ReportPet({ pet }: Props) {
  const { addPet, editPet } = usePets();
  const { user } = useUser();
  const navigate = useNavigate();
  const [name, setName] = useState(pet?.name ?? '');
  const [type, setType] = useState<PetInput['type']>(pet?.type ?? 'Perro');
  const [breed, setBreed] = useState(pet?.breed ?? '');
  const [description, setDescription] = useState(pet?.description ?? '');
  const [imageUrl, setImageUrl] = useState(pet?.imageUrl ?? '');
  const [contactPhone, setContactPhone] = useState(pet?.contactPhone ?? user?.phone ?? '');
  const [location, setLocation] = useState<Location>(pet?.location ?? { label: '', x: 50, y: 50 });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) { navigate('/login'); return; }
    const input: PetInput = { name: name.trim(), type, breed: breed.trim(), description: description.trim(), imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1457140072488-019a7e79a0a7?w=900&q=85', contactPhone: contactPhone.trim(), location: { ...location, label: location.label.trim() }, ownerEmail: user.email };
    if (pet) editPet(pet.id, input); else addPet(input);
    navigate('/my-pets');
  }

  return <form className="report-form" onSubmit={submit}><div className="form-panel form-stack"><div className="form-section-heading"><span>01</span><div><h2>Sobre tu mascota</h2><p>Contanos lo necesario para reconocerla.</p></div></div><div className="form-grid"><TextField label="Nombre" name="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ej. Luna" required /><div className="select-field"><label htmlFor="pet-type">Tipo de mascota</label><select id="pet-type" value={type} onChange={(event) => setType(event.target.value as PetInput['type'])}><option>Perro</option><option>Gato</option><option>Otro</option></select></div></div><TextField label="Raza o características" name="breed" value={breed} onChange={(event) => setBreed(event.target.value)} placeholder="Ej. Mestiza, pelaje marrón" required /><TextField label="Descripción" name="description" multiline value={description} onChange={(event) => setDescription(event.target.value)} placeholder="¿Tiene collar? ¿Cómo se comporta?" required /><TextField label="URL de la foto" name="imageUrl" type="url" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} placeholder="https://..." hint="Opcional. Si no agregás una foto, mostraremos una imagen de ejemplo." /></div><div className="form-panel form-stack"><div className="form-section-heading"><span>02</span><div><h2>Última ubicación</h2><p>Marcá el lugar donde fue vista por última vez.</p></div></div><TextField label="Barrio y ciudad" name="location" value={location.label} onChange={(event) => setLocation({ ...location, label: event.target.value })} placeholder="Ej. Palermo, Buenos Aires" required /><Map value={location} onChange={setLocation} /><TextField label="Teléfono para contactarte" name="contactPhone" type="tel" value={contactPhone} onChange={(event) => setContactPhone(event.target.value)} placeholder="11 1234 5678" required /></div><div className="report-submit"><p>Al publicar, tu teléfono será visible para quien tenga información sobre tu mascota.</p><Button type="submit">{pet ? 'Guardar cambios' : 'Publicar reporte'} <span>→</span></Button></div></form>;
}
