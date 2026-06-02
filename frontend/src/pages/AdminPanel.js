import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [tab, setTab] = useState('applications');
  const [newJob, setNewJob] = useState({
    title: '', company: '', location: '', type: 'Full-time',
    salary: '', skills: '', description: ''
  });
  const [jobMsg, setJobMsg] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/admin/applications').then(res => setApplications(res.data));
    axios.get('http://localhost:8000/jobs').then(res => setJobs(res.data));
  }, []);

  const updateStatus = async (appId, status) => {
    await axios.put(`http://localhost:8000/applications/${appId}/status`, { status });
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status } : a));
  };

  const deleteJob = async (jobId) => {
    await axios.delete(`http://localhost:8000/jobs/${jobId}`);
    setJobs(prev => prev.filter(j => j.id !== jobId));
  };

  const postJob = async () => {
    try {
      const payload = { ...newJob, skills: newJob.skills.split(',').map(s => s.trim()) };
      const res = await axios.post('http://localhost:8000/jobs', payload);
      setJobs(prev => [...prev, res.data]);
      setJobMsg('✅ Job posted successfully!');
      setNewJob({ title: '', company: '', location: '', type: 'Full-time', salary: '', skills: '', description: '' });
    } catch { setJobMsg('❌ Failed to post job.'); }
  };

  const statusColors = {
    'Pending':  { bg: '#fff3e0', color: '#e65100' },
    'Reviewed': { bg: '#e3f2fd', color: '#1565c0' },
    'Accepted': { bg: '#e8f5e9', color: '#2e7d32' },
    'Rejected': { bg: '#ffebee', color: '#c62828' },
  };

  const inputStyle = {
    width: '100%', padding: '11px 14px', border: '1px solid #e0e0e0',
    borderRadius: '8px', fontSize: '14px', outline: 'none',
    boxSizing: 'border-box', marginBottom: '12px', fontFamily: 'inherit'
  };

  return (
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '26px', fontWeight: 'bold', marginBottom: '25px' }}>⚙️ Admin Panel</h2>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '25px' }}>
        {['applications', 'jobs', 'post'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '10px 24px', borderRadius: '8px', border: 'none',
            cursor: 'pointer', fontSize: '14px', fontWeight: '600',
            backgroundColor: tab === t ? '#4f46e5' : '#f0f0f0',
            color: tab === t ? '#fff' : '#555'
          }}>
            {t === 'applications' ? '📋 Applications' : t === 'jobs' ? '💼 Manage Jobs' : '➕ Post Job'}
          </button>
        ))}
      </div>

      {/* Applications Tab */}
      {tab === 'applications' && (
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '25px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
          <h3 style={{ fontWeight: '600', marginBottom: '20px' }}>All Applications ({applications.length})</h3>
          {applications.length === 0 ? (
            <p style={{ color: '#999', textAlign: 'center', padding: '30px' }}>No applications yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {applications.map(app => (
                <div key={app.id} style={{ border: '1px solid #f0f0f0', borderRadius: '12px', padding: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <p style={{ fontWeight: '600' }}>{app.user_name} <span style={{ color: '#999', fontWeight: 'normal', fontSize: '13px' }}>({app.user_email})</span></p>
                    <p style={{ color: '#4f46e5', fontSize: '14px', margin: '4px 0' }}>{app.job_title} @ {app.company}</p>
                    <p style={{ color: '#999', fontSize: '12px' }}>Applied: {app.applied_at}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{
                      backgroundColor: statusColors[app.status]?.bg, color: statusColors[app.status]?.color,
                      padding: '4px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600'
                    }}>{app.status}</span>
                    <select value={app.status} onChange={e => updateStatus(app.id, e.target.value)}
                      style={{ padding: '7px 12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}>
                      {['Pending', 'Reviewed', 'Accepted', 'Rejected'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Manage Jobs Tab */}
      {tab === 'jobs' && (
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '25px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
          <h3 style={{ fontWeight: '600', marginBottom: '20px' }}>All Jobs ({jobs.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {jobs.map(job => (
              <div key={job.id} style={{ border: '1px solid #f0f0f0', borderRadius: '10px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontWeight: '600' }}>{job.title}</p>
                  <p style={{ color: '#4f46e5', fontSize: '13px' }}>{job.company} · {job.location}</p>
                </div>
                <button onClick={() => deleteJob(job.id)} style={{
                  backgroundColor: '#ffebee', color: '#c62828', border: 'none',
                  padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '600'
                }}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Post Job Tab */}
      {tab === 'post' && (
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
          <h3 style={{ fontWeight: '600', marginBottom: '20px' }}>Post a New Job</h3>
          {jobMsg && <p style={{ marginBottom: '15px', padding: '10px 15px', borderRadius: '8px', backgroundColor: jobMsg.includes('✅') ? '#e8f5e9' : '#ffebee', color: jobMsg.includes('✅') ? '#2e7d32' : '#c62828' }}>{jobMsg}</p>}
          <input placeholder="Job Title" value={newJob.title} onChange={e => setNewJob({ ...newJob, title: e.target.value })} style={inputStyle} />
          <input placeholder="Company" value={newJob.company} onChange={e => setNewJob({ ...newJob, company: e.target.value })} style={inputStyle} />
          <input placeholder="Location" value={newJob.location} onChange={e => setNewJob({ ...newJob, location: e.target.value })} style={inputStyle} />
          <input placeholder="Salary (e.g. 10-15 LPA)" value={newJob.salary} onChange={e => setNewJob({ ...newJob, salary: e.target.value })} style={inputStyle} />
          <input placeholder="Skills (comma separated)" value={newJob.skills} onChange={e => setNewJob({ ...newJob, skills: e.target.value })} style={inputStyle} />
          <select value={newJob.type} onChange={e => setNewJob({ ...newJob, type: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
            <option>Full-time</option><option>Remote</option><option>Part-time</option><option>Internship</option>
          </select>
          <textarea placeholder="Job description..." value={newJob.description} onChange={e => setNewJob({ ...newJob, description: e.target.value })} rows={4}
            style={{ ...inputStyle, resize: 'vertical' }} />
          <button onClick={postJob} style={{
            backgroundColor: '#4f46e5', color: '#fff', border: 'none',
            padding: '13px 35px', borderRadius: '10px', fontSize: '15px',
            fontWeight: '600', cursor: 'pointer'
          }}>Post Job</button>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;