import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <nav style={{
      backgroundColor: '#fff', padding: '0 40px',
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', height: '65px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
      position: 'sticky', top: 0, zIndex: 1000
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1 style={{ color: '#4f46e5', fontSize: '22px', fontWeight: 'bold' }}>
          💼 JobPortal
        </h1>
      </Link>

      <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
        <Link to="/" style={{ color: '#555', textDecoration: 'none', fontSize: '15px' }}>Home</Link>
        <Link to="/jobs" style={{ color: '#555', textDecoration: 'none', fontSize: '15px' }}>Find Jobs</Link>

        {user ? (
          <>
            <Link to="/dashboard" style={{ color: '#555', textDecoration: 'none', fontSize: '15px' }}>Dashboard</Link>
            {user.role === 'admin' && (
              <Link to="/admin" style={{ color: '#555', textDecoration: 'none', fontSize: '15px' }}>Admin</Link>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                backgroundColor: '#4f46e5', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 'bold', fontSize: '14px'
              }}>{user.name[0].toUpperCase()}</div>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>{user.name}</span>
              <button onClick={handleLogout} style={{
                backgroundColor: '#f0f0f0', border: 'none',
                padding: '8px 16px', borderRadius: '8px',
                cursor: 'pointer', fontSize: '13px', color: '#555'
              }}>Logout</button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: '#4f46e5', textDecoration: 'none', fontSize: '15px', fontWeight: '500' }}>Login</Link>
            <Link to="/register" style={{
              backgroundColor: '#4f46e5', color: '#fff',
              padding: '9px 22px', borderRadius: '8px',
              textDecoration: 'none', fontSize: '14px', fontWeight: '500'
            }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;