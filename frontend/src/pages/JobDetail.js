import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const JobDetail = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applied, setApplied] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:8000/jobs/${id}`)
      .then(res => setJob(res.data))
      .catch(() => navigate('/jobs'));
  }, [id]);

  const handleApply = async () => {
    if (!user) { navigate('/login'); return; }
    try {
      await axios.post('http://localhost:8000/apply', {
        job_id: id,
        user_email: user.email,
        user_name: user.name,
        cover_letter: coverLetter
      });
      setApplied(true);
      setMessage('✅ Application submitted successfully!');
    } catch (err) {
      setMessage('⚠️ ' + (err.response?.data?.detail || 'Something went wrong'));
    }
  };

  if (!job) return <p style={{ textAlign: 'center', padding: '80px', color: '#999' }}>Loading...</p>;

  const typeColors = {
    'Full-time': { bg: '#e8f5e9', color: '#2e7d32' },
    'Remote': { bg: '#e3f2fd', color: '#1565c0' },
  };

  return (
    <div style={{ padding: '40px', maxWidth: '850px', margin: '0 auto' }}>
      <button onClick={() => navigate('/jobs')} style={{
        background: 'none', border: 'none', color: '#4f46e5',
        cursor: 'pointer', fontSize: '15px', marginBottom: '25px', padding: 0
      }}>← Back to Jobs</button>

      <div style={{
        backgroundColor: '#fff', borderRadius: '16px',
        padding: '35px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', marginBottom: '25px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <h1 style={{ fontSize: '26px', fontWeight: 'bold' }}>{job.title}</h1>
              <span style={{
                backgroundColor: typeColors[job.type]?.bg || '#f0f0f0',
                color: typeColors[job.type]?.color || '#666',
                padding: '4px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600'
              }}>{job.type}</span>
            </div>
            <p style={{ color: '#4f46e5', fontSize: '17px', fontWeight: '500', marginBottom: '12px' }}>🏢 {job.company}</p>
            <div style={{ display: 'flex', gap: '25px', color: '#666', fontSize: '14px' }}>
              <span>📍 {job.location}</span>
              <span>💰 {job.salary}</span>
              <span>🕐 {job.posted}</span>
            </div>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #f0f0f0', margin: '20px 0' }} />

        <h3 style={{ fontSize: '17px', fontWeight: '600', marginBottom: '10px' }}>Job Description</h3>
        <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '20px' }}>{job.description}</p>

        <h3 style={{ fontSize: '17px', fontWeight: '600', marginBottom: '12px' }}>Required Skills</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {job.skills.map((skill, i) => (
            <span key={i} style={{
              backgroundColor: '#f0f0ff', color: '#4f46e5',
              padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: '500'
            }}>{skill}</span>
          ))}
        </div>
      </div>

      {/* Apply Section */}
      <div style={{
        backgroundColor: '#fff', borderRadius: '16px',
        padding: '35px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>Apply for this Job</h3>

        {message && (
          <div style={{
            padding: '12px 18px', borderRadius: '8px', marginBottom: '20px',
            backgroundColor: applied ? '#e8f5e9' : '#fff3e0',
            color: applied ? '#2e7d32' : '#e65100', fontWeight: '500'
          }}>{message}</div>
        )}

        {!applied && (
          <>
            <textarea
              placeholder="Write a short cover letter (optional)..."
              value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
              rows={5}
              style={{
                width: '100%', padding: '14px', border: '1px solid #e0e0e0',
                borderRadius: '10px', fontSize: '14px', outline: 'none',
                resize: 'vertical', boxSizing: 'border-box', marginBottom: '15px',
                fontFamily: 'inherit'
              }}
            />
            <button onClick={handleApply} style={{
              backgroundColor: '#4f46e5', color: '#fff', border: 'none',
              padding: '13px 35px', borderRadius: '10px', fontSize: '15px',
              fontWeight: '600', cursor: 'pointer'
            }}>
              {user ? 'Submit Application' : 'Login to Apply'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default JobDetail;