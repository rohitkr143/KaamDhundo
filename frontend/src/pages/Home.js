import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '50px',
        textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '600px',
        width: '100%',
        animation: 'fadeIn 0.8s ease'
      }}>
        <h1 style={{ fontSize: '52px', marginBottom: '10px' }}>🔨</h1>
        <h1 style={{
          fontSize: '42px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '10px',
          fontWeight: 'bold'
        }}>KaamDhundo</h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
          Local workers aur employers ka sabse bada platform 🚀
        </p>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/register')} style={{
            padding: '14px 28px', background: 'linear-gradient(135deg, #11998e, #38ef7d)',
            color: 'white', fontSize: '16px', borderRadius: '10px',
            border: 'none', fontWeight: 'bold'
          }}>Register Karo</button>

          <button onClick={() => navigate('/login')} style={{
            padding: '14px 28px', background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white', fontSize: '16px', borderRadius: '10px',
            border: 'none', fontWeight: 'bold'
          }}>Login Karo</button>

          <button onClick={() => navigate('/jobs')} style={{
            padding: '14px 28px', background: 'linear-gradient(135deg, #f093fb, #f5576c)',
            color: 'white', fontSize: '16px', borderRadius: '10px',
            border: 'none', fontWeight: 'bold'
          }}>Jobs Dekho</button>

          <button onClick={() => navigate('/post-job')} style={{
            padding: '14px 28px', background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
            color: 'white', fontSize: '16px', borderRadius: '10px',
            border: 'none', fontWeight: 'bold'
          }}>Job Post Karo</button>
        </div>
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

export default Home;