import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Jobs = ({ user }) => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('All');
  const [type, setType] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (location !== 'All') params.location = location;
      if (type !== 'All') params.type = type;
      const res = await axios.get('http://localhost:8000/jobs', { params });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const typeColors = {
    'Full-time': { bg: '#e8f5e9', color: '#2e7d32' },
    'Remote': { bg: '#e3f2fd', color: '#1565c0' },
    'Part-time': { bg: '#fff3e0', color: '#e65100' },
    'Internship': { bg: '#f3e5f5', color: '#6a1b9a' },
  };

  return (
    <div style={{ padding: '30px 40px', maxWidth: '1100px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '25px' }}>Find Jobs</h2>

      {/* Search & Filters */}
      <div style={{
        backgroundColor: '#fff', borderRadius: '12px', padding: '20px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)', marginBottom: '25px',
        display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center'
      }}>
        <input
          type="text" placeholder="Search jobs, skills, companies..."
          value={search} onChange={e => setSearch(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && fetchJobs()}
          style={{
            flex: 1, minWidth: '200px', padding: '11px 15px',
            border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '14px', outline: 'none'
          }}
        />
        <select value={location} onChange={e => setLocation(e.target.value)}
          style={{ padding: '11px 15px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' }}>
          <option value="All">All Locations</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Delhi">Delhi</option>
          <option value="Pune">Pune</option>
          <option value="Remote">Remote</option>
        </select>
        <select value={type} onChange={e => setType(e.target.value)}
          style={{ padding: '11px 15px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' }}>
          <option value="All">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Remote">Remote</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
        </select>
        <button onClick={fetchJobs} style={{
          backgroundColor: '#4f46e5', color: '#fff', border: 'none',
          padding: '11px 25px', borderRadius: '8px', cursor: 'pointer',
          fontSize: '14px', fontWeight: '600'
        }}>Search</button>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', color: '#999', padding: '50px' }}>Loading jobs...</p>
      ) : (
        <div>
          <p style={{ color: '#666', marginBottom: '15px', fontSize: '14px' }}>{jobs.length} jobs found</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {jobs.map(job => (
              <div key={job.id} style={{
                backgroundColor: '#fff', borderRadius: '12px', padding: '25px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.06)', border: '1px solid #f0f0f0',
                transition: 'box-shadow 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(79,70,229,0.12)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1a1a2e' }}>{job.title}</h3>
                      <span style={{
                        backgroundColor: typeColors[job.type]?.bg || '#f0f0f0',
                        color: typeColors[job.type]?.color || '#666',
                        padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600'
                      }}>{job.type}</span>
                    </div>
                    <p style={{ color: '#4f46e5', fontWeight: '500', marginBottom: '8px' }}>🏢 {job.company}</p>
                    <div style={{ display: 'flex', gap: '20px', color: '#666', fontSize: '14px', marginBottom: '12px' }}>
                      <span>📍 {job.location}</span>
                      <span>💰 {job.salary}</span>
                      <span>🕐 {job.posted}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {job.skills.map((skill, i) => (
                        <span key={i} style={{
                          backgroundColor: '#f0f0ff', color: '#4f46e5',
                          padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500'
                        }}>{skill}</span>
                      ))}
                    </div>
                  </div>
                  <Link to={`/job/${job.id}`} style={{
                    backgroundColor: '#4f46e5', color: '#fff',
                    padding: '10px 22px', borderRadius: '8px',
                    textDecoration: 'none', fontSize: '14px',
                    fontWeight: '600', whiteSpace: 'nowrap', marginLeft: '20px'
                  }}>View Job</Link>
                </div>
              </div>
            ))}
            {jobs.length === 0 && (
              <p style={{ textAlign: 'center', color: '#999', padding: '50px', fontSize: '16px' }}>No jobs found. Try different filters.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;