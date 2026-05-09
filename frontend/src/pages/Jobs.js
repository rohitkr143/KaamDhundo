import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/jobs/all');
        setJobs(res.data.jobs);
      } catch (error) {
        console.log(error);
      }
    };
    fetchJobs();
  }, []);

  const handleApply = async (jobId) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `http://localhost:5000/api/jobs/apply/${jobId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message);
    } catch (error) {
      setMessage(error.response.data.message);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '50px auto', padding: '20px' }}>
      <h2>Saari Jobs 💼</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {jobs.length === 0 ? (
        <p>Koi job nahi hai abhi!</p>
      ) : (
        jobs.map((job) => (
          <div key={job._id} style={{
            border: '1px solid #ddd', borderRadius: '8px',
            padding: '20px', marginBottom: '15px'
          }}>
            <h3>{job.title}</h3>
            <p>{job.description}</p>
            <p>💰 Salary: Rs. {job.salary}</p>
            <p>📍 Location: {job.location.city} - {job.location.pincode}</p>
            <p>🔧 Skills: {job.skills.join(', ')}</p>
            <p>👤 Employer: {job.employer.name}</p>
            <button
              onClick={() => handleApply(job._id)}
              style={{
                padding: '10px 20px', background: 'green',
                color: 'white', borderRadius: '8px',
                border: 'none', cursor: 'pointer'
              }}>
              Apply Karo
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Jobs;