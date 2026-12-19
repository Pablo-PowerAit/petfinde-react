import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import { Button } from '../ui/Button';
import { TextField } from '../ui/TextField';

export function LoginForm() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const { login } = useUser();
  const navigate = useNavigate();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login({ name: name.trim() || email.split('@')[0], email: email.trim().toLowerCase(), phone: phone.trim() });
    navigate('/me');
  }

  return <div className="form-panel"><div className="form-tabs" role="tablist" aria-label="Tipo de acceso"><button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Ingresar</button><button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Crear cuenta</button></div><form onSubmit={submit} className="form-stack">{mode === 'register' && <TextField label="Tu nombre" name="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="¿Cómo te llamás?" required /> }<TextField label="Correo electrónico" name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@ejemplo.com" required />{mode === 'register' && <TextField label="Teléfono de contacto" name="phone" type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="11 1234 5678" required /> }<Button type="submit">{mode === 'login' ? 'Ingresar a mi cuenta' : 'Crear mi cuenta'} <span>→</span></Button><p className="form-note">Esta es una demo: ingresá con cualquier correo. Tus datos se guardan solo en este navegador.</p></form></div>;
}
