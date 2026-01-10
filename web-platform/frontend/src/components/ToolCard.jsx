import React from 'react';

function ToolCard({ tool, isSelected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      style={{
        padding: '15px',
        background: isSelected ? '#e3f2fd' : '#fff',
        border: isSelected ? '2px solid #2196f3' : '1px solid #ddd',
        borderRadius: '6px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        marginBottom: '8px'
      }}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.background = '#f5f5f5';
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.background = '#fff';
      }}
    >
      <h4 style={{ margin: '0 0 5px 0', color: '#333' }}>{tool.name}</h4>
      <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
        {tool.description}
      </p>
    </div>
  );
}

export default ToolCard;

