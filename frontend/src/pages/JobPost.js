import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function JobPost() {
  const [formData, setFormData] = useState({
    title: '', description: '', salary: '',
    city: '', pincode: '', skills: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const res = await axios.post(
        'http://localhost:5000/api/jobs/create',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message);
      setTimeout(() => navigate('/jobs'), 2000);
    } catch (error) {
      setMessage(error.response.data.message);
    }
    setLoading(false);
  };

  const inputStyle = {
    width: '100%', padding: '12px 15px',
    border: '2px solid #eee', borderRadius: '10px',
    fontSize: '15px', outline: 'none', marginBottom: '15px'
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '20px'
    }}>
      <div style={{
        background: 'white', borderRadius: '20px',
        padding: '40px', width: '100%', maxWidth: '500px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.8s ease'
      }}>
        <h1 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '5px' }}>💼</h1>
        <h2 style={{
          textAlign: 'center',
          background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '30px', fontSize: '24px'
        }}>Job Post Karo</h2>

        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Job Title" onChange={handleChange} style={inputStyle} />
          <textarea name="description" placeholder="Job Description" onChange={handleChange}
            style={{ ...inputStyle, height: '100px', resize: 'none' }} />
          <input name="salary" type="number" placeholder="Salary (Rs.)" onChange={handleChange} style={inputStyle} />
          <input name="city" placeholder="City" onChange={handleChange} style={inputStyle} />
          <input name="pincode" placeholder="Pincode" onChange={handleChange} style={inputStyle} />
          <input name="skills" placeholder="Skills (comma se alag karo)" onChange={handleChange} style={inputStyle} />

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px',
            background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
            color: 'white', fontSize: '16px', fontWeight: 'bold',
            borderRadius: '10px', border: 'none'
          }}>
            {loading ? 'Post ho rahi hai...' : 'Job Post Karo 🚀'}
          </button>
        </form>

        {message && (
          <p style={{
            textAlign: 'center', marginTop: '15px',
            color: 'green', fontWeight: '500'
          }}>{message}</p>
        )}

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#666', fontSize: '14px' }}>
          <span onClick={() => navigate('/')}
            style={{ color: '#4facfe', cursor: 'pointer', fontWeight: 'bold' }}>
            🏠 Home pe wapas jao
          </span>
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default JobPost;