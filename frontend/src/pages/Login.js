import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:8000/login', form);
      setUser(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed');
    }
  };

  const inputStyle = {
    width: '100%', padding: '13px 15px', border: '1px solid #e0e0e0',
    borderRadius: '10px', fontSize: '15px', outline: 'none',
    boxSizing: 'border-box', marginBottom: '15px', fontFamily: 'inherit'
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: '#f0f2f5'
    }}>
      <div style={{
        backgroundColor: '#fff', borderRadius: '20px', padding: '45px 40px',
        width: '420px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '45px', marginBottom: '10px' }}>💼</div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Welcome Back</h2>
          <p style={{ color: '#999', marginTop: '5px' }}>Login to your account</p>
        </div>

        {error && <p style={{ color: '#e53935', backgroundColor: '#ffebee', padding: '10px 15px', borderRadius: '8px', marginBottom: '15px', fontSize: '14px' }}>{error}</p>}

        <input type="email" placeholder="Email address" value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })} style={inputStyle} />
        <input type="password" placeholder="Password" value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          onKeyPress={e => e.key === 'Enter' && handleSubmit()} style={inputStyle} />

        <button onClick={handleSubmit} style={{
          width: '100%', padding: '14px', backgroundColor: '#4f46e5',
          color: '#fff', border: 'none', borderRadius: '10px',
          fontSize: '16px', fontWeight: '600', cursor: 'pointer', marginBottom: '20px'
        }}>Login</button>

        <p style={{ textAlign: 'center', color: '#666', fontSize: '14px' }}>
          Don't have an account? <Link to="/register" style={{ color: '#4f46e5', fontWeight: '600' }}>Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;