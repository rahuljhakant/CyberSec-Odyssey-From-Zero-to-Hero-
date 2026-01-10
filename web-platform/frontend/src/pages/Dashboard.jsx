import React from 'react';
import ProgressTracker from '../components/ProgressTracker';
import PhaseCard from '../components/PhaseCard';

function Dashboard() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '36px', color: '#333', marginBottom: '30px' }}>
        📊 Dashboard
      </h1>
      
      <div style={{ marginBottom: '40px' }}>
        <ProgressTracker />
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        <PhaseCard phase="Phase 1: Foundation" />
        <PhaseCard phase="Phase 2: Attacker's Toolkit" />
        <PhaseCard phase="Phase 3: Professional" />
      </div>
    </div>
  );
}

export default Dashboard;

