import React, { useState, useEffect } from 'react';

interface LogEntry {
  id: number;
  time: string;
  msg: string;
  type: 'info' | 'ai' | 'success';
}

const AIAgentLog: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isOpen, setIsOpen] = useState(true);

  // Helper to add fake log entries for demonstration
  const addLog = (msg: string, type: 'info' | 'ai' | 'success' = 'info') => {
    const entry: LogEntry = {
      id: Date.now(),
      time: new Date().toLocaleTimeString(),
      msg,
      type
    };
    setLogs(prev => [entry, ...prev].slice(0, 50));
  };

  useEffect(() => {
    // Initial logs
    addLog('AI Agent 核心已啟動...', 'info');
    addLog('正在監聽全域商務意圖...', 'ai');
  }, []);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="glass-card" 
        style={{ position: 'fixed', bottom: '24px', right: '24px', cursor: 'pointer', padding: '8px 16px', border: '1px solid var(--primary)', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600 }}
      >
        AI Agent ACTIVE ◉
      </button>
    );
  }

  return (
    <div className="glass-card ai-agent-log fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', paddingBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <span style={{ color: 'var(--primary)', fontWeight: 700, letterSpacing: '1px' }}>AI AGENT LOG</span>
        <button 
          onClick={() => setIsOpen(false)}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}
        >
          ×
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {logs.map(log => (
          <div key={log.id} style={{ color: log.type === 'ai' ? '#a78bfa' : log.type === 'success' ? '#10b981' : '#94a3b8' }}>
            <span style={{ opacity: 0.5 }}>[{log.time}]</span> {log.msg}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIAgentLog;
