import React from 'react';
import { useParams } from 'react-router-dom';

function Exercise() {
  const { exerciseId } = useParams();
  
  return (
    <div>
      <h1>Exercise: {exerciseId}</h1>
    </div>
  );
}

export default Exercise;

