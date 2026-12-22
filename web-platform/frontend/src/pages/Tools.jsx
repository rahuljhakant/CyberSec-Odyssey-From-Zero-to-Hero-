import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ToolCard from '../components/ToolCard';
import ToolExecution from '../components/ToolExecution';
import ExecutionResults from '../components/ExecutionResults';

function Tools() {
  const [tools, setTools] = useState({});
  const [selectedTool, setSelectedTool] = useState(null);
  const [executionId, setExecutionId] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchTools(); }, []);

  useEffect(() => {
    if (executionId) {
      const interval = setInterval(() => { checkExecutionStatus(executionId); }, 2000);
      return () => clearInterval(interval);
    }
  }, [executionId]);

  const fetchTools = async () => {
    try {
      const response = await api.get('/api/tools/list');
      setTools(response.data);
    } catch (error) {
      console.error('Error fetching tools:', error);
    }
  };

  const checkExecutionStatus = async (id) => {
    try {
      const response = await api.get(`/api/tools/status/${id}`);
      setResults(response.data);
      if (['completed', 'error', 'timeout'].includes(response.data.status)) setLoading(false);
    } catch (error) {
      console.error('Error checking status:', error);
      setLoading(false);
    }
  };

  const handleToolSelect = (tool) => {
    setSelectedTool(tool);
    setExecutionId(null);
    setResults(null);
  };

  const handleExecute = async (target, parameters) => {
    setLoading(true);
    setResults(null);
    try {
      const cleanParams = {};
      for (const [key, value] of Object.entries(parameters)) {
        if (value !== '' && value !== null && value !== undefined) cleanParams[key] = value;
      }
      const response = await api.post('/api/tools/execute', {
        tool_name: selectedTool.id,
        target: target || '',
        parameters: cleanParams,
        tool_type: getToolType(selectedTool.id),
      });
      setExecutionId(response.data.execution_id);
    } catch (error) {
      console.error('Error executing tool:', error);
      setLoading(false);
      const errorMsg = error.response?.data?.detail || error.message || 'Unknown error';
      alert('Error executing tool: ' + errorMsg);
    }
  };

  const getToolType = (toolId) => {
    if (['network-scanner', 'packet-sniffer'].includes(toolId)) return 'network';
    if (['sqli-tester', 'xss-generator', 'subdomain-enumerator'].includes(toolId)) return 'web';
    if (['automated-recon'].includes(toolId)) return 'recon';
    return 'other';
  };

  const toolCategories = [
    { name: 'Network Tools', key: 'network', icon: '🌐' },
    { name: 'Web Security', key: 'web', icon: '🕸️' },
    { name: 'Reconnaissance', key: 'recon', icon: '🔍' },
    { name: 'Active Directory', key: 'active_directory', icon: '🏢' },
  ];

  return (
    <div className="container-wide">
      <div className="page-head">
        <div className="eyebrow">Lab Execution</div>
        <h1 className="page-title">🌐 Security Tools</h1>
        <p className="page-sub">Run the kit's safe teaching tools against your own lab. For the full toolkit, see the <a href="/arsenal">Arsenal</a>.</p>
      </div>

      <div className="banner banner-warn" style={{ margin: '14px 0 22px' }}>
        ⚠️ <b>Authorized targets only.</b> These execute real tools server-side — use only on systems you own
        or have explicit written permission to test (e.g. <code>127.0.0.1</code> or your lab VMs).
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.2fr', gap: 20, alignItems: 'start' }}>
        {/* Tools list */}
        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: 16, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Available Tools</h2>
          {toolCategories.map(category => (
            tools[category.key] && (
              <div key={category.key} style={{ marginBottom: 18 }}>
                <h3 style={{ fontSize: 14, margin: '0 0 10px' }}>{category.icon} {category.name}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {tools[category.key].map(tool => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      isSelected={selectedTool?.id === tool.id}
                      onSelect={() => handleToolSelect(tool)}
                    />
                  ))}
                </div>
              </div>
            )
          ))}
        </div>

        {/* Execution panel */}
        <div>
          {selectedTool ? (
            <div className="card">
              <ToolExecution tool={selectedTool} onExecute={handleExecute} loading={loading} />
              {results && <ExecutionResults results={results} />}
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '56px 24px', color: 'var(--muted-2)' }}>
              <div style={{ fontSize: 34, marginBottom: 10 }}>🛠️</div>
              <p style={{ margin: 0 }}>Select a tool from the list to begin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Tools;
