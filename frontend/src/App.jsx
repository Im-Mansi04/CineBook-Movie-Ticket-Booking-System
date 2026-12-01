import { Routes, Route } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Home from '../pages/Home';
import MovieDetails from '../pages/MovieDetails';
import Login from '../pages/Login';
import Register from '../pages/Register';
import BookingPage from '../pages/BookingPage';
import MyBookings from '../pages/MyBookings';
import AdminDashboard from '../pages/AdminDashboard';
import ProtectedRoute from '../components/ProtectedRoute';
import NotFound from '../pages/NotFound';

export default function App() {
  return <div className="app-shell"><Navbar/><main className="page-main"><Routes>
    <Route path="/" element={<Home/>}/><Route path="/movies/:id" element={<MovieDetails/>}/>
    <Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
    <Route path="/booking/:showId" element={<ProtectedRoute><BookingPage/></ProtectedRoute>}/>
    <Route path="/my-bookings" element={<ProtectedRoute><MyBookings/></ProtectedRoute>}/>
    <Route path="/admin" element={<ProtectedRoute admin><AdminDashboard/></ProtectedRoute>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></main><Footer/></div>;
}
