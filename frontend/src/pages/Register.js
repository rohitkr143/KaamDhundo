import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '',
    role: 'worker', phone: '', city: '', pincode: '', skills: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        phone: formData.phone,
        location: { city: formData.city, pincode: formData.pincode },
        skills: formData.skills.split(',')
      });
      setMessage(res.data.message);
      setTimeout(() => navigate('/login'), 1500);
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
      background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '20px'
    }}>
      <div style={{
        background: 'white', borderRadius: '20px',
        padding: '40px', width: '100%', maxWidth: '450px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.8s ease'
      }}>
        <h1 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '5px' }}>🔨</h1>
        <h2 style={{
          textAlign: 'center',
          background: 'linear-gradient(135deg, #11998e, #38ef7d)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '30px', fontSize: '24px'
        }}>Register Karo</h2>

        <form onSubmit={handleRegister}>
          <input name="name" placeholder="Poora Naam" onChange={handleChange} style={inputStyle} />
          <input name="email" type="email" placeholder="Email" onChange={handleChange} style={inputStyle} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} style={inputStyle} />

          <select name="role" onChange={handleChange} style={inputStyle}>
            <option value="worker">Worker</option>
            <option value="employer">Employer</option>
          </select>

          <input name="phone" placeholder="Phone Number" onChange={handleChange} style={inputStyle} />
          <input name="city" placeholder="City" onChange={handleChange} style={inputStyle} />
          <input name="pincode" placeholder="Pincode" onChange={handleChange} style={inputStyle} />
          <input name="skills" placeholder="Skills (comma se alag karo)" onChange={handleChange} style={inputStyle} />

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px',
            background: 'linear-gradient(135deg, #11998e, #38ef7d)',
            color: 'white', fontSize: '16px', fontWeight: 'bold',
            borderRadius: '10px', border: 'none'
          }}>
            {loading ? 'Register ho raha hai...' : 'Register Karo'}
          </button>
        </form>

        {message && (
          <p style={{
            textAlign: 'center', marginTop: '15px',
            color: message.includes('successful') ? 'green' : 'red',
            fontWeight: '500'
          }}>{message}</p>
        )}

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#666', fontSize: '14px' }}>
          Pehle se account hai?{' '}
          <span onClick={() => navigate('/login')}
            style={{ color: '#11998e', cursor: 'pointer', fontWeight: 'bold' }}>
            Login Karo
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

export default Register;