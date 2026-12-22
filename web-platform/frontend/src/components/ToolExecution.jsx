import React, { useState } from 'react';

function ToolExecution({ tool, onExecute, loading }) {
  const [target, setTarget] = useState('');
  const [parameters, setParameters] = useState({});

  const handleParameterChange = (key, value) => {
    setParameters(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requiresTarget = !tool.id.includes('xss-generator');
    if (requiresTarget && !target.trim()) {
      alert('Please enter a target');
      return;
    }
    onExecute(target.trim(), parameters);
  };

  return (
    <div>
      <div className="row" style={{ gap: 8, marginBottom: 4 }}>
        <span className="badge" style={{ background: 'var(--good)' }}>LAB</span>
        <h2 style={{ margin: 0, fontSize: 20 }}>{tool.name}</h2>
      </div>
      <p className="muted" style={{ marginTop: 4, marginBottom: 18, fontSize: 13.5 }}>{tool.description}</p>

      <form onSubmit={handleSubmit}>
        {!tool.id.includes('xss-generator') && (
          <div style={{ marginBottom: 15 }}>
            <label className="label">Target (IP / URL / Domain):</label>
            <input
              className="input"
              type="text"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="e.g., 127.0.0.1 or your-lab-vm.local"
              required
            />
          </div>
        )}

        {tool.parameters && Object.keys(tool.parameters).length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <h3 style={{ fontSize: 14, margin: '0 0 10px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Parameters</h3>
            {Object.entries(tool.parameters).map(([key, param]) => (
              <div key={key} style={{ marginBottom: 12 }}>
                <label className="label">{key}{param.description && ` — ${param.description}`}</label>
                <input
                  className="input"
                  type={param.type === 'number' ? 'number' : 'text'}
                  value={parameters[key] ?? param.default ?? ''}
                  onChange={(e) => handleParameterChange(key, e.target.value)}
                  placeholder={param.default || ''}
                />
              </div>
            ))}
          </div>
        )}

        <button type="submit" disabled={loading} className="btn btn-block">
          {loading ? '⏳ Executing…' : '▶ Execute Tool'}
        </button>
      </form>
    </div>
  );
}

export default ToolExecution;
