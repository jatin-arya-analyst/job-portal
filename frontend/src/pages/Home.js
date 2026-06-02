import React from 'react';
import { Link } from 'react-router-dom';

const stats = [
  { number: '500+', label: 'Jobs Available' },
  { number: '200+', label: 'Companies Hiring' },
  { number: '10K+', label: 'Job Seekers' },
  { number: '95%', label: 'Success Rate' },
];

const categories = [
  { icon: '💻', label: 'Technology', count: 120 },
  { icon: '📊', label: 'Data Science', count: 85 },
  { icon: '🎨', label: 'Design', count: 64 },
  { icon: '📱', label: 'Mobile Dev', count: 48 },
  { icon: '☁️', label: 'Cloud/DevOps', count: 72 },
  { icon: '🤖', label: 'AI/ML', count: 95 },
];

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
        color: '#fff', padding: '90px 40px', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '18px', lineHeight: 1.2 }}>
          Find Your Dream Job Today
        </h1>
        <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.85)', marginBottom: '40px' }}>
          Connect with top companies and land your perfect role
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/jobs" style={{
            backgroundColor: '#fff', color: '#4f46e5',
            padding: '14px 35px', borderRadius: '10px',
            textDecoration: 'none', fontSize: '16px', fontWeight: '600'
          }}>Browse Jobs</Link>
          <Link to="/register" style={{
            backgroundColor: 'transparent', color: '#fff',
            padding: '14px 35px', borderRadius: '10px',
            textDecoration: 'none', fontSize: '16px', fontWeight: '600',
            border: '2px solid rgba(255,255,255,0.6)'
          }}>Post a Job</Link>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '0', backgroundColor: '#fff',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
      }}>
        {stats.map((stat, i) => (
          <div key={i} style={{
            padding: '30px', textAlign: 'center',
            borderRight: i < 3 ? '1px solid #f0f0f0' : 'none'
          }}>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#4f46e5' }}>{stat.number}</p>
            <p style={{ color: '#666', fontSize: '14px', marginTop: '5px' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div style={{ padding: '60px 40px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', textAlign: 'center', marginBottom: '10px' }}>Browse by Category</h2>
        <p style={{ color: '#999', textAlign: 'center', marginBottom: '40px' }}>Find jobs in your area of expertise</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', maxWidth: '900px', margin: '0 auto' }}>
          {categories.map((cat, i) => (
            <Link to="/jobs" key={i} style={{ textDecoration: 'none' }}>
              <div style={{
                backgroundColor: '#fff', borderRadius: '12px', padding: '25px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.06)', display: 'flex',
                alignItems: 'center', gap: '15px', cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                border: '1px solid #f0f0f0'
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(79,70,229,0.15)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)'; }}
              >
                <span style={{ fontSize: '32px' }}>{cat.icon}</span>
                <div>
                  <p style={{ fontWeight: '600', color: '#333', fontSize: '15px' }}>{cat.label}</p>
                  <p style={{ color: '#4f46e5', fontSize: '13px', marginTop: '3px' }}>{cat.count} jobs</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
        padding: '60px 40px', textAlign: 'center', color: '#fff'
      }}>
        <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '15px' }}>Ready to Get Hired?</h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '30px', fontSize: '16px' }}>Create your profile and start applying today</p>
        <Link to="/register" style={{
          backgroundColor: '#fff', color: '#4f46e5',
          padding: '14px 35px', borderRadius: '10px',
          textDecoration: 'none', fontSize: '16px', fontWeight: '600'
        }}>Get Started Free</Link>
      </div>
    </div>
  );
};

export default Home;