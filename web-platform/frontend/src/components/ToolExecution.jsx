import React, { useState } from 'react';

function ToolExecution({ tool, onExecute, loading }) {
  const [target, setTarget] = useState('');
  const [parameters, setParameters] = useState({});

  const handleParameterChange = (key, value) => {
    setParameters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Some tools don't require a target (like XSS generator)
    const requiresTarget = !tool.id.includes('xss-generator');
    if (requiresTarget && !target.trim()) {
      alert('Please enter a target');
      return;
    }
    onExecute(target.trim(), parameters);
  };

  return (
    <div>
      <h2 style={{ marginTop: 0, color: '#333' }}>{tool.name}</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>{tool.description}</p>

      <form onSubmit={handleSubmit}>
        {!tool.id.includes('xss-generator') && (
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Target (IP/URL/Domain):
            </label>
            <input
              type="text"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="e.g., 192.168.1.1 or example.com"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
              required
            />
          </div>
        )}

        {tool.parameters && Object.keys(tool.parameters).length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', marginBottom: '10px' }}>Parameters:</h3>
            {Object.entries(tool.parameters).map(([key, param]) => (
              <div key={key} style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>
                  {key} {param.description && `(${param.description})`}:
                </label>
                <input
                  type={param.type === 'number' ? 'number' : 'text'}
                  value={parameters[key] || param.default || ''}
                  onChange={(e) => handleParameterChange(key, e.target.value)}
                  placeholder={param.default || ''}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '14px'
                  }}
                />
              </div>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            background: loading ? '#ccc' : '#2196f3',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Executing...' : 'Execute Tool'}
        </button>
      </form>
    </div>
  );
}

export default ToolExecution;

