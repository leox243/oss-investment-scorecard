import { useState, useEffect } from 'react';

export default function DiscoveryTasks() {
  const [tasks, setTasks] = useState([
    { id: 101, type: 'pcc_agency', value: '國防部軍備局', status: 'completed', summary: '發現 24 筆標案，新增 3 家廠商', last_run: '2026-04-10' },
    { id: 102, type: 'lawplayer_ubn', value: '22099131', status: 'running', summary: '抓取訴訟紀錄中...', last_run: '執行中' },
    { id: 103, type: 'keyword_discovery', value: '無人機系統', status: 'pending', summary: '等待 Worker 認領', last_run: '-' }
  ]);

  const [newKeyword, setNewKeyword] = useState('');

  const handleAddTask = () => {
    if (!newKeyword) return;
    const newTask = {
      id: Math.floor(Math.random() * 1000),
      type: 'keyword_discovery',
      value: newKeyword,
      status: 'pending',
      summary: '等待 Worker 認領',
      last_run: '-'
    };
    setTasks([newTask, ...tasks]);
    setNewKeyword('');
  };

  return (
    <div className="discovery-tasks-container fade-in">
      <div className="glass-card" style={{ padding: '30px', marginBottom: '30px' }}>
        <h3>情報發現任務 (Discovery Center)</h3>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
          在此設定關鍵字或機關名稱。外部 Worker 將領取任務並從標案、網站中挖掘「潛在廠商」及其證據。
        </p>

        <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
          <input 
            type="text" 
            className="admin-input" 
            placeholder="輸入機關名稱或產業關鍵字..." 
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
          />
          <select className="admin-select">
            <option value="agency">🏢 指定機關標案掃描</option>
            <option value="keyword">🔑 產業關鍵字挖掘</option>
            <option value="lawsuit">⚖️ 訴訟深度核查 (UBN)</option>
          </select>
          <button className="btn-main" onClick={handleAddTask}>新增任務</button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '32px' }}>
        <h4 style={{ marginBottom: '20px' }}>目前任務狀態</h4>
        <div className="task-list">
          {tasks.map(task => (
            <div key={task.id} className={`task-item ${task.status}`}>
              <div className="task-info">
                <span className="task-id">#{task.id}</span>
                <span className="task-type">{task.type}</span>
                <span className="task-value">{task.value}</span>
              </div>
              <div className="task-summary">{task.summary}</div>
              <div className="task-meta">
                <span className="task-status-pill">{task.status}</span>
                <span className="task-date">{task.last_run}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .admin-input {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          padding: 12px 20px;
          border-radius: 12px;
          outline: none;
        }
        .admin-select {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          padding: 12px;
          border-radius: 12px;
        }
        .task-list { display: flex; flex-direction: column; gap: 15px; }
        .task-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px;
          background: rgba(255,255,255,0.02);
          border-radius: 16px;
          border-left: 4px solid #6366f1;
        }
        .task-item.running { border-left-color: #60a5fa; animation: pulse 2s infinite; }
        .task-item.completed { border-left-color: #10b981; }
        .task-item.pending { border-left-color: #94a3b8; }
        
        .task-info { display: flex; align-items: center; gap: 15px; flex: 1; }
        .task-id { color: var(--text-muted); font-family: monospace; }
        .task-type { 
          font-size: 0.75rem; 
          text-transform: uppercase; 
          background: rgba(255,255,255,0.05); 
          padding: 4px 8px; 
          border-radius: 4px; 
        }
        .task-value { font-weight: 600; font-size: 1.1rem; }
        .task-summary { flex: 1; font-size: 0.9rem; color: var(--text-secondary); }
        .task-meta { display: flex; align-items: center; gap: 20px; }
        .task-status-pill { font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: #fff; }
        .task-date { font-size: 0.8rem; color: var(--text-muted); min-width: 80px; }

        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
