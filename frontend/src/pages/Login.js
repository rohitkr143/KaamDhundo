import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });
      setMessage(res.data.message);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setTimeout(() => navigate('/jobs'), 1500);
    } catch (error) {
      setMessage(error.response.data.message);
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.8s ease'
      }}>
        <h1 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '5px' }}>🔨</h1>
        <h2 style={{
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '30px',
          fontSize: '24px'
        }}>Login Karo</h2>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ fontSize: '14px', color: '#666', marginBottom: '5px', display: 'block' }}>Email</label>
            <input
              type="email"
              placeholder="apna@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%', padding: '12px 15px',
                border: '2px solid #eee', borderRadius: '10px',
                fontSize: '15px', outline: 'none'
              }}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ fontSize: '14px', color: '#666', marginBottom: '5px', display: 'block' }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%', padding: '12px 15px',
                border: '2px solid #eee', borderRadius: '10px',
                fontSize: '15px', outline: 'none'
              }}
            />
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white', fontSize: '16px', fontWeight: 'bold',
            borderRadius: '10px', border: 'none'
          }}>
            {loading ? 'Login ho raha hai...' : 'Login Karo'}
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
          Account nahi hai?{' '}
          <span onClick={() => navigate('/register')}
            style={{ color: '#667eea', cursor: 'pointer', fontWeight: 'bold' }}>
            Register Karo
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

export default Login;