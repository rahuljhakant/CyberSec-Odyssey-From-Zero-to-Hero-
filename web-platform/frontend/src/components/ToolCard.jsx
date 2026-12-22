import React from 'react';

function ToolCard({ tool, isSelected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className="card-2 card-hover"
      style={{
        padding: '13px 15px',
        border: isSelected ? '1px solid var(--accent)' : '1px solid var(--line)',
        background: isSelected ? 'rgba(79,140,255,0.12)' : 'var(--panel-2)',
      }}
    >
      <h4 style={{ margin: '0 0 4px 0', fontSize: 14.5 }}>{tool.name}</h4>
      <p className="muted" style={{ margin: 0, fontSize: 13 }}>{tool.description}</p>
    </div>
  );
}

export default ToolCard;
