import React from 'react';

function ExecutionResults({ results }) {
  const colors = {
    completed: 'var(--good)',
    running: 'var(--accent)',
    error: 'var(--bad)',
    timeout: 'var(--warn)',
  };
  const statusColor = colors[results.status] || 'var(--muted)';

  return (
    <div style={{ marginTop: 26 }}>
      <h3 style={{ margin: '0 0 14px', fontSize: 16 }}>Execution Results</h3>

      <div className="card-2" style={{ marginBottom: 14, padding: 14 }}>
        <div className="row" style={{ gap: 10 }}>
          <span className="muted" style={{ fontSize: 13 }}>Status</span>
          <span className="status" style={{ background: statusColor }}>{results.status.toUpperCase()}</span>
          {results.return_code !== undefined && (
            <span className="muted" style={{ fontSize: 13, marginLeft: 'auto' }}>
              return code: <b style={{ color: 'var(--ink)' }}>{results.return_code}</b>
            </span>
          )}
        </div>
      </div>

      {results.output && (
        <div style={{ marginBottom: 14 }}>
          <div className="label">Output</div>
          <pre className="terminal">{results.output}</pre>
        </div>
      )}

      {results.error && (
        <div>
          <div className="label" style={{ color: 'var(--bad)' }}>Error</div>
          <pre className="terminal" style={{ color: '#ffb4bb', borderColor: 'var(--bad)' }}>{results.error}</pre>
        </div>
      )}

      {results.status === 'running' && (
        <div className="banner banner-info" style={{ textAlign: 'center', color: 'var(--accent)' }}>
          ⏳ Tool is still running… results update automatically.
        </div>
      )}
    </div>
  );
}

export default ExecutionResults;
