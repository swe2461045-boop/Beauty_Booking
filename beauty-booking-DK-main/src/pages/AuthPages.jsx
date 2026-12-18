import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

const panel = { maxWidth: 480, margin: '54px auto', padding: 30, background: '#fff', border: '1px solid #eee7e2', borderRadius: 18, boxShadow: '0 14px 40px #39271b0d' };
const field = { width: '100%', padding: '13px 14px', border: '1px solid #ded6d0', borderRadius: 10, marginTop: 7, marginBottom: 16, font: 'inherit', boxSizing: 'border-box' };
const button = { width: '100%', padding: 14, border: 0, borderRadius: 10, background: '#8a6256', color: 'white', fontWeight: 700, cursor: 'pointer', font: 'inherit' };

export function Login() {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate(); const location = useLocation();
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  if (isAuthenticated) return <Navigate to={user.role === 'admin' ? '/admin' : user.role === 'staff' ? '/staff' : '/dashboard'} replace />;
  const submit = e => { e.preventDefault(); const result = login(email, password); if (!result.success) return setError(result.message); const dest = location.state?.from?.pathname || (result.user.role === 'admin' ? '/admin' : result.user.role === 'staff' ? '/staff' : '/dashboard'); navigate(dest, { replace: true }); };
  return <main style={panel}><p style={{ color: '#987365', letterSpacing: 2, fontSize: 12 }}>MAISON BEAUTY · ACCOUNT</p><h1 style={{ marginTop: 4 }}>Нэвтрэх</h1><p>Бүртгэлтэй эрхээрээ нэвтэрнэ үү.</p>{error && <p role="alert" style={{ color: '#b42318' }}>{error}</p>}<form onSubmit={submit}><label>Имэйл<input style={field} type="email" required value={email} onChange={e=>setEmail(e.target.value)} /></label><label>Нууц үг<input style={field} type="password" required value={password} onChange={e=>setPassword(e.target.value)} /></label><button style={button}>Нэвтрэх</button></form><p>Бүртгэлгүй юу? <Link to="/register">Бүртгүүлэх</Link></p><p style={{ fontSize: 12, color: '#766b65' }}>Туршилт: admin@maison.mn / staff@maison.mn / customer@maison.mn — нууц үг: 123456</p><Link to="/">← Нүүр хуудас</Link></main>;
}

export function Register() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' }); const [message, setMessage] = useState('');
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); const result = register(form); setMessage(result.message); if (result.success) setTimeout(() => navigate('/login'), 900); };
  return <main style={panel}><p style={{ color: '#987365', letterSpacing: 2, fontSize: 12 }}>MAISON BEAUTY · ACCOUNT</p><h1>Бүртгүүлэх</h1><p>Шинэ үйлчлүүлэгчийн бүртгэл үүсгэнэ.</p>{message && <p role="status">{message}</p>}<form onSubmit={submit}><label>Нэр<input style={field} name="name" required value={form.name} onChange={change}/></label><label>Имэйл<input style={field} type="email" name="email" required value={form.email} onChange={change}/></label><label>Утас<input style={field} name="phone" required value={form.phone} onChange={change}/></label><label>Нууц үг<input style={field} type="password" name="password" minLength="6" required value={form.password} onChange={change}/></label><button style={button}>Бүртгэл үүсгэх</button></form><p>Бүртгэлтэй юу? <Link to="/login">Нэвтрэх</Link></p></main>;
}
