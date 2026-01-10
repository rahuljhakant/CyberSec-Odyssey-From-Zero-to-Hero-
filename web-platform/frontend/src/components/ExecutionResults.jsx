import React from 'react';

function ExecutionResults({ results }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#4caf50';
      case 'running':
        return '#2196f3';
      case 'error':
        return '#f44336';
      case 'timeout':
        return '#ff9800';
      default:
        return '#666';
    }
  };

  return (
    <div style={{ marginTop: '30px' }}>
      <h3 style={{ marginBottom: '15px', color: '#333' }}>Execution Results</h3>
      
      <div style={{
        padding: '15px',
        background: '#f5f5f5',
        borderRadius: '6px',
        marginBottom: '15px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <strong>Status:</strong>
          <span style={{
            padding: '4px 12px',
            borderRadius: '4px',
            background: getStatusColor(results.status),
            color: '#fff',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            {results.status.toUpperCase()}
          </span>
        </div>
        
        {results.return_code !== undefined && (
          <div style={{ marginBottom: '10px' }}>
            <strong>Return Code:</strong> {results.return_code}
          </div>
        )}
      </div>

      {results.output && (
        <div style={{ marginBottom: '15px' }}>
          <h4 style={{ marginBottom: '10px', color: '#333' }}>Output:</h4>
          <pre style={{
            background: '#1e1e1e',
            color: '#d4d4d4',
            padding: '15px',
            borderRadius: '6px',
            overflow: 'auto',
            maxHeight: '400px',
            fontSize: '13px',
            fontFamily: 'monospace',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word'
          }}>
            {results.output}
          </pre>
        </div>
      )}

      {results.error && (
        <div>
          <h4 style={{ marginBottom: '10px', color: '#f44336' }}>Error:</h4>
          <pre style={{
            background: '#ffebee',
            color: '#c62828',
            padding: '15px',
            borderRadius: '6px',
            overflow: 'auto',
            maxHeight: '300px',
            fontSize: '13px',
            fontFamily: 'monospace',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            border: '1px solid #ef5350'
          }}>
            {results.error}
          </pre>
        </div>
      )}

      {results.status === 'running' && (
        <div style={{
          padding: '15px',
          background: '#e3f2fd',
          borderRadius: '6px',
          textAlign: 'center',
          color: '#1976d2'
        }}>
          ⏳ Tool is still running... Results will update automatically.
        </div>
      )}
    </div>
  );
}

export default ExecutionResults;

