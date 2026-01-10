import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontSize: '48px', color: '#333', marginBottom: '20px' }}>
          🛡️ CyberSec Odyssey
        </h1>
        <p style={{ fontSize: '20px', color: '#666', marginBottom: '30px' }}>
          Your complete practical cybersecurity learning journey
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link
            to="/dashboard"
            style={{
              padding: '15px 30px',
              background: '#2196f3',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              fontSize: '16px'
            }}
          >
            View Dashboard
          </Link>
          <Link
            to="/tools"
            style={{
              padding: '15px 30px',
              background: '#4caf50',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              fontSize: '16px'
            }}
          >
            Launch Tools
          </Link>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginTop: '40px'
      }}>
        <div style={{
          background: '#fff',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#2196f3' }}>🌐 Network Tools</h2>
          <p>Port scanners, packet sniffers, and network analysis tools</p>
        </div>
        
        <div style={{
          background: '#fff',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#4caf50' }}>🕸️ Web Security</h2>
          <p>SQL injection testers, XSS generators, and web vulnerability scanners</p>
        </div>
        
        <div style={{
          background: '#fff',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#ff9800' }}>🔍 Reconnaissance</h2>
          <p>Subdomain enumeration, automated recon, and information gathering</p>
        </div>
      </div>
    </div>
  );
}

export default Home;

