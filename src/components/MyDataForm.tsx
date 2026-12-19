import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import { usePets } from '../hooks/usePets';
import { Button } from '../ui/Button';
import { TextField } from '../ui/TextField';

export function MyDataForm() {
  const { user, updateUser, logout } = useUser();
  const { updateOwnerEmail } = usePets();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextEmail = email.trim().toLowerCase();
    if (user && user.email !== nextEmail) updateOwnerEmail(user.email, nextEmail);
    updateUser({ name: name.trim(), email: nextEmail, phone: phone.trim() });
    setSaved(true);
  }

  function signOut() { logout(); navigate('/'); }

  return <form className="form-panel form-stack" onSubmit={submit}><TextField label="Nombre completo" name="name" value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} required /><TextField label="Correo electrónico" name="email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false); }} required /><TextField label="Teléfono" name="phone" type="tel" value={phone} onChange={(event) => { setPhone(event.target.value); setSaved(false); }} placeholder="11 1234 5678" /><div className="form-actions"><Button type="submit">Guardar cambios</Button><Button type="button" variant="ghost" onClick={signOut}>Cerrar sesión</Button></div>{saved && <p className="success-message" role="status">Tus datos se guardaron correctamente.</p>}</form>;
}
