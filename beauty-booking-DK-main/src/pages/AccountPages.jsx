import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { useContext } from 'react';
import { services, money } from '../data';
import { createContext } from 'react';

// Захиалгын мэдээллийг үндсэн App-ийн Store Context-оос props хэлбэрээр авна.
export function Dashboard() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const leave = () => { logout(); navigate('/'); };
  return <main style={wrap}><h1>Тавтай морил, {user.name}</h1><p>Таны бүртгэлийн мэдээлэл</p><section style={card}><p><b>Нэр:</b> {user.name}</p><p><b>Имэйл:</b> {user.email}</p><p><b>Эрхийн түвшин:</b> Үйлчлүүлэгч</p><p><b>Утас:</b> {user.phone || '—'}</p></section><div style={{display:'flex',gap:12,flexWrap:'wrap'}}><Link style={linkBtn} to="/booking">Цаг захиалах</Link><Link style={linkBtn} to="/my-bookings">Миний захиалгууд</Link><button style={linkBtn} onClick={leave}>Системээс гарах</button></div></main>;
}
export function StaffDashboard({ bookings = [] }) {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <main style={wrap}><h1>Ажилтны самбар</h1><p>Сайн байна уу, {user.name}. Захиалгын мэдээлэлтэй танилцана уу.</p><section style={card}><h2>Захиалгын тоо: {bookings.length}</h2>{bookings.slice(0,8).map(b=><p key={b.id}>{b.date} · {b.time} — {b.customer} — {b.service} ({b.status})</p>)}{!bookings.length && <p>Одоогоор захиалга алга.</p>}</section><button style={linkBtn} onClick={()=>{logout();navigate('/')}}>Системээс гарах</button></main>;
}
export function MyBookings({ bookings = [], setBookings }) {
  const { user } = useAuth();
  const mine = bookings.filter(b => b.phone === user.phone || b.customer === user.name);
  const cancelBooking = (id) => {
    if (!window.confirm('Энэ захиалгыг цуцлах уу?')) return;
    setBookings?.(current => current.map(item => item.id === id && item.status === 'Хүлээгдэж буй' ? { ...item, status: 'Цуцалсан' } : item));
  };
  return <main className="account-wrap"><h1>Миний захиалгууд</h1><p>{user.name}</p><section className="account-card">{mine.map(b=><article key={b.id} className="account-booking"><div><b>{b.service}</b><p>{b.date} · {b.time} · {b.specialist}</p><p>{money(b.price)} · <span className={'status '+(b.status==='Баталгаажсан'?'confirmed':b.status==='Цуцалсан'?'cancelled':'pending')}>{b.status}</span></p></div>{b.status === 'Хүлээгдэж буй' && <button className="account-cancel" onClick={()=>cancelBooking(b.id)}>Захиалга цуцлах</button>}</article>)}{!mine.length && <p>Таны бүртгэлтэй захиалга одоогоор алга байна. <Link to="/booking">Цаг захиалах</Link></p>}</section><Link to="/dashboard">← Самбар руу буцах</Link></main>;
}
const wrap={maxWidth:900,margin:'55px auto',padding:'0 22px',minHeight:'48vh'};
const card={background:'#fff',border:'1px solid #eee7e2',borderRadius:16,padding:24,margin:'22px 0'};
const linkBtn={display:'inline-block',padding:'12px 18px',border:0,borderRadius:10,background:'#8a6256',color:'#fff',textDecoration:'none',cursor:'pointer',font:'inherit'};
