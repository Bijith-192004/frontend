import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import ProtectedRoute from './component/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Menu from './pages/Menu';
import Booking from './pages/Booking';
import MyBooking from './pages/MyBooking';
import AdminDashboard from './pages/AdminDashboard';
import CustomOrder from './pages/CustomOrder';

function HomeRedirect() {
  const { user } = useContext(AuthContext);
  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }
  return <Navigate to="/menu" replace />;
}

function CustomerOnly({ children }) {
  const { user } = useContext(AuthContext);
  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomeRedirect />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/custom-order" element={<CustomOrder />} />
              <Route
                path="/menu"
                element={
                  <CustomerOnly>
                    <Menu />
                  </CustomerOnly>
                }
              />
              <Route
                path="/booking"
                element={
                  <CustomerOnly>
                    <ProtectedRoute>
                      <Booking />
                    </ProtectedRoute>
                  </CustomerOnly>
                }
              />
              <Route
                path="/my-bookings"
                element={
                  <CustomerOnly>
                    <ProtectedRoute>
                      <MyBooking />
                    </ProtectedRoute>
                  </CustomerOnly>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}