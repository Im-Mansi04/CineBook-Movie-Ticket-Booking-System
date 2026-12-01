import { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('cinebook_user') || 'null'); } catch { return null; } });
  const save = data => { localStorage.setItem('cinebook_token', data.token); localStorage.setItem('cinebook_user', JSON.stringify(data.user)); setUser(data.user); };
  const login = async values => { const { data } = await api.post('/auth/login', values); save(data); return data.user; };
  const register = async values => { const { data } = await api.post('/auth/register', values); save(data); return data.user; };
  const logout = () => { localStorage.removeItem('cinebook_token'); localStorage.removeItem('cinebook_user'); setUser(null); };
  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
