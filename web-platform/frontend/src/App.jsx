import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Phase from './pages/Phase';
import Exercise from './pages/Exercise';
import Dashboard from './components/Dashboard';
import Tools from './pages/Tools';
import Arsenal from './pages/Arsenal';
import './App.css';

function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <NavLink to="/" className="nav-brand">
          <span className="dot">🛡️</span> CyberSec Odyssey
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Home</NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Dashboard</NavLink>
          <NavLink to="/arsenal" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Arsenal</NavLink>
          <NavLink to="/tools" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Tools</NavLink>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="App app-shell">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/arsenal" element={<Arsenal />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/phase/:phaseId" element={<Phase />} />
          <Route path="/exercise/:exerciseId" element={<Exercise />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
