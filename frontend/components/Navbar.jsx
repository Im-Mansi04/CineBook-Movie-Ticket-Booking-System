import { Film, Ticket, UserRound, LogOut, ShieldCheck } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Navbar() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const signOut = () => { logout(); navigate('/'); };
  return <header className="topbar"><div className="container nav-inner"><Link to="/" className="brand"><span className="brand-mark"><Film size={21}/></span><span>CINE<span className="brand-accent">BOOK</span></span></Link><nav className="nav-links"><NavLink to="/">Explore</NavLink>{user && <NavLink to="/my-bookings"><Ticket size={16}/> My bookings</NavLink>}{user?.isAdmin && <NavLink to="/admin"><ShieldCheck size={16}/> Admin</NavLink>}</nav><div className="nav-actions">{user ? <><span className="nav-user"><UserRound size={16}/> {user.name.split(' ')[0]}</span><button className="icon-button" onClick={signOut} title="Sign out"><LogOut size={17}/></button></> : <><Link className="nav-login" to="/login">Sign in</Link><Link className="button button-small" to="/register">Join now</Link></>}</div></div></header>;
}
