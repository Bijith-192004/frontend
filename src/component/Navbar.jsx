import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/menu', { replace: true });
    window.location.replace('/menu');
  };

  const handleCustomOrderClick = (e) => {
    const token = localStorage.getItem('token');
    if (!user && !token) {
      e.preventDefault();
      navigate('/login');
    }
  };

  const whiteLinkStyle = {
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '15px',
    textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
  };

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '14px',
        padding: '15px 40px',
        background: 'linear-gradient(135deg, #c6881c 0%, #dfa02c 50%, #c6881c 100%)',
        borderBottom: '2px solid rgba(34, 24, 15, 0.35)',
        boxShadow: '0 6px 18px rgba(0, 0, 0, 0.35)',
        color: '#ffffff',
      }}
    >
      <Link
        to={user?.role === 'admin' ? '/admin' : '/menu'}
        className="brand-font"
        style={{
          color: '#ffffff',
          fontSize: '23px',
          fontWeight: 'bold',
          textDecoration: 'none',
          textShadow: '0 1px 4px rgba(0, 0, 0, 0.55)',
        }}
      >
        TBR Catering &amp; Events
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '22px', flexWrap: 'wrap' }}>
        {user ? (
          user.role === 'admin' ? (
            <>
              <Link to="/admin" style={whiteLinkStyle}>
                Admin Panel
              </Link>
              <a href="#order-details" style={whiteLinkStyle}>
                Order Details
              </a>
              <span
                style={{
                  color: '#ffffff',
                  fontWeight: '600',
                  textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
                }}
              >
                Hi, Admin
              </span>
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  backgroundColor: '#22180f',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  padding: '7px 15px',
                  borderRadius: '7px',
                  cursor: 'pointer',
                  fontWeight: '700',
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/menu" style={whiteLinkStyle}>
                Menu
              </Link>
              <Link to="/custom-order" style={whiteLinkStyle}>
                Custom Order
              </Link>
              <Link to="/my-bookings" style={whiteLinkStyle}>
                My Orders
              </Link>
              <span
                style={{
                  color: '#ffffff',
                  fontWeight: '600',
                  textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
                }}
              >
                Hi, {user.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  backgroundColor: '#22180f',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.35)',
                  padding: '7px 15px',
                  borderRadius: '7px',
                  cursor: 'pointer',
                  fontWeight: '700',
                }}
              >
                Logout
              </button>
            </>
          )
        ) : (
          <>
            <Link to="/menu" style={whiteLinkStyle}>
              Menu
            </Link>
            <Link
              to="/custom-order"
              onClick={handleCustomOrderClick}
              style={whiteLinkStyle}
            >
              Custom Order
            </Link>
            <Link to="/login" style={whiteLinkStyle}>
              Login
            </Link>
            <Link
              to="/register"
              style={{
                ...whiteLinkStyle,
                backgroundColor: 'rgba(34, 24, 15, 0.35)',
                padding: '6px 14px',
                borderRadius: '7px',
                border: '1px solid rgba(255, 255, 255, 0.45)',
              }}
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}