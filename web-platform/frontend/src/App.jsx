import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Phase from './pages/Phase';
import Exercise from './pages/Exercise';
import Dashboard from './components/Dashboard';
import Tools from './pages/Tools';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav style={{
          background: '#2196f3',
          padding: '15px 20px',
          color: '#fff',
          marginBottom: '20px'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'flex',
            gap: '20px',
            alignItems: 'center'
          }}>
            <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '20px' }}>
              🛡️ CyberSec Odyssey
            </Link>
            <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none', marginLeft: 'auto' }}>
              Dashboard
            </Link>
            <Link to="/tools" style={{ color: '#fff', textDecoration: 'none' }}>
              Tools
            </Link>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/phase/:phaseId" element={<Phase />} />
          <Route path="/exercise/:exerciseId" element={<Exercise />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

