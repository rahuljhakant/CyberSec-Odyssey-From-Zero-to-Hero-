import React from 'react';
import ProgressTracker from './ProgressTracker';
import PhaseCard from './PhaseCard';

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <ProgressTracker />
      <PhaseCard phase="Phase 1" />
    </div>
  );
}

export default Dashboard;

