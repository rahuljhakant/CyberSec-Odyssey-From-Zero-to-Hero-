import React from 'react';
import { useParams } from 'react-router-dom';

function Phase() {
  const { phaseId } = useParams();
  
  return (
    <div>
      <h1>Phase: {phaseId}</h1>
    </div>
  );
}

export default Phase;

