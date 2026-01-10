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

  useEffect(() => {
    fetchTools();
  }, []);

  useEffect(() => {
    if (executionId) {
      const interval = setInterval(() => {
        checkExecutionStatus(executionId);
      }, 2000);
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
      if (response.data.status === 'completed' || response.data.status === 'error' || response.data.status === 'timeout') {
        setLoading(false);
      }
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
      // Clean parameters - remove empty values
      const cleanParams = {};
      for (const [key, value] of Object.entries(parameters)) {
        if (value !== '' && value !== null && value !== undefined) {
          cleanParams[key] = value;
        }
      }
      
      const response = await api.post('/api/tools/execute', {
        tool_name: selectedTool.id,
        target: target || '',
        parameters: cleanParams,
        tool_type: getToolType(selectedTool.id)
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
    { name: 'Active Directory', key: 'active_directory', icon: '🏢' }
  ];

  return (
    <div className="tools-container" style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '30px', color: '#333' }}>Security Tools</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Tools List */}
        <div>
          <div style={{ 
            background: '#f5f5f5', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '20px'
          }}>
            <h2 style={{ marginTop: 0 }}>Available Tools</h2>
            
            {toolCategories.map(category => (
              tools[category.key] && (
                <div key={category.key} style={{ marginBottom: '20px' }}>
                  <h3 style={{ color: '#666', fontSize: '18px' }}>
                    {category.icon} {category.name}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
        </div>

        {/* Tool Execution Panel */}
        <div>
          {selectedTool ? (
            <div style={{ 
              background: '#fff', 
              padding: '20px', 
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <ToolExecution
                tool={selectedTool}
                onExecute={handleExecute}
                loading={loading}
              />
              
              {results && (
                <ExecutionResults results={results} />
              )}
            </div>
          ) : (
            <div style={{ 
              background: '#f5f5f5', 
              padding: '40px', 
              borderRadius: '8px',
              textAlign: 'center',
              color: '#999'
            }}>
              <p>Select a tool from the list to begin</p>
            </div>
          )}
        </div>
      </div>

      <div style={{ 
        marginTop: '30px', 
        padding: '15px', 
        background: '#fff3cd', 
        borderRadius: '8px',
        border: '1px solid #ffc107'
      }}>
        <strong>⚠️ Warning:</strong> These tools are for educational purposes only. 
        Only use on systems you own or have explicit permission to test. 
        Unauthorized use is illegal.
      </div>
    </div>
  );
}

export default Tools;

