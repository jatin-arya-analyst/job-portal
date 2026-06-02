import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = ({ user }) => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8000/applications/${user.email}`)
      .then(res => setApplications(res.data));
  }, [user.email]);

  const statusColors = {
    'Pending':  { bg: '#fff3e0', color: '#e65100' },
    'Reviewed': { bg: '#e3f2fd', color: '#1565c0' },
    'Accepted': { bg: '#e8f5e9', color: '#2e7d32' },
    'Rejected': { bg: '#ffebee', color: '#c62828' },
  };

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>

      {/* Profile Card */}
      <div style={{
        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
        borderRadius: '16px', padding: '35px',
        color: '#fff', marginBottom: '30px',
        display: 'flex', alignItems: 'center', gap: '25px'
      }}>
        <div style={{
          width: '70px', height: '70px', borderRadius: '50%',
          backgroundColor: 'rgba(255,255,255,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '28px', fontWeight: 'bold', flexShrink: 0
        }}>{user.name[0].toUpperCase()}</div>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>{user.name}</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px' }}>{user.email}</p>
          <span style={{
            backgroundColor: 'rgba(255,255,255,0.2)', padding: '3px 14px',
            borderRadius: '20px', fontSize: '13px', marginTop: '8px', display: 'inline-block'
          }}>{user.role}</span>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <p style={{ fontSize: '36px', fontWeight: 'bold' }}>{applications.length}</p>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>Applications</p>
        </div>
      </div>

      {/* Skills */}
      {user.skills?.length > 0 && (
        <div style={{
          backgroundColor: '#fff', borderRadius: '16px', padding: '25px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.06)', marginBottom: '25px'
        }}>
          <h3 style={{ fontSize: '17px', fontWeight: '600', marginBottom: '15px' }}>Your Skills</h3>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {user.skills.map((skill, i) => (
              <span key={i} style={{
                backgroundColor: '#f0f0ff', color: '#4f46e5',
                padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: '500'
              }}>{skill}</span>
            ))}
          </div>
        </div>
      )}

      {/* Applications */}
      <div style={{
        backgroundColor: '#fff', borderRadius: '16px', padding: '25px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)'
      }}>
        <h3 style={{ fontSize: '17px', fontWeight: '600', marginBottom: '20px' }}>My Applications</h3>

        {applications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
            <p style={{ fontSize: '40px', marginBottom: '10px' }}>📋</p>
            <p>No applications yet. <a href="/jobs" style={{ color: '#4f46e5' }}>Browse jobs</a></p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {applications.map(app => (
              <div key={app.id} style={{
                border: '1px solid #f0f0f0', borderRadius: '12px', padding: '20px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <h4 style={{ fontWeight: '600', marginBottom: '5px' }}>{app.job_title}</h4>
                  <p style={{ color: '#4f46e5', fontSize: '14px', marginBottom: '5px' }}>🏢 {app.company}</p>
                  <p style={{ color: '#999', fontSize: '13px' }}>Applied on {app.applied_at}</p>
                </div>
                <span style={{
                  backgroundColor: statusColors[app.status]?.bg || '#f0f0f0',
                  color: statusColors[app.status]?.color || '#666',
                  padding: '6px 18px', borderRadius: '20px',
                  fontSize: '13px', fontWeight: '600'
                }}>{app.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;