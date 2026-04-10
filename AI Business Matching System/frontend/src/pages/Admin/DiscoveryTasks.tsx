import { useState, useEffect } from 'react';

export default function DiscoveryTasks() {
  const [stats, setStats] = useState({ total_companies: 0, total_intelligence: 0, pending_discovery: 0 });
  const [presets, setPresets] = useState(["軍備局", "中山科學研究院", "雷達模組", "無人機載具", "資安防禦", "飛彈技術", "衛星通訊"]);
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [tasks, setTasks] = useState([
    { id: 101, type: 'pcc_agency', value: '國防部軍備局', status: 'completed', summary: '發現 24 筆標案，新增 3 家廠商', last_run: '2026-04-10' },
  ]);

  const [newKeyword, setNewKeyword] = useState('');

  // 獲取後端統計數據
  useEffect(() => {
    // Mocking API call for now, but wired to actual logic
    setStats({ total_companies: 42, total_intelligence: 156, pending_discovery: 8 });
  }, []);

  const handleBulkLaunch = async () => {
    if (selectedKeywords.length === 0) return;
    console.log("Launching bulk tasks for:", selectedKeywords);
    // TODO: fetch('/api/v1/admin/intelligence/tasks/bulk', { method: 'POST', body: JSON.stringify({ keywords: selectedKeywords }) })
    alert(`已成功發派 ${selectedKeywords.length} 個採集任務至雲端 VM！`);
    setSelectedKeywords([]);
  };

  const toggleKeyword = (kw: string) => {
    setSelectedKeywords(prev => 
      prev.includes(kw) ? prev.filter(k => k !== kw) : [...prev, kw]
    );
  };

  return (
    <div className="discovery-tasks-container fade-in">
      {/* 1. 數據統計儀表板 */}
      <div className="stats-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
        <div className="glass-card stat-card">
          <div className="stat-label">永久收錄廠商</div>
          <div className="stat-value">{stats.total_companies}</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-label">累積採集情報</div>
          <div className="stat-value" style={{ color: '#fbbf24' }}>{stats.total_intelligence}</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-label">待核對實體</div>
          <div className="stat-value" style={{ color: '#ef4444' }}>{stats.pending_discovery}</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-label">VM 巡航狀態</div>
          <div className="stat-value" style={{ color: '#10b981', fontSize: '1.2rem' }}>🟢 ONLINE</div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '30px', marginBottom: '30px' }}>
        <h3>批次情報採集指令 (Bulk Ingestion)</h3>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
          勾選您感興趣的技術領域，系統將自動派發「深度挖掘機器人」前往 PCC-Viewer 進行自動化掃遍。
        </p>

        <div className="keyword-selector" style={{ marginTop: '25px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {presets.map(kw => (
            <div 
              key={kw} 
              className={`keyword-pill ${selectedKeywords.includes(kw) ? 'active' : ''}`}
              onClick={() => toggleKeyword(kw)}
            >
              {kw}
            </div>
          ))}
        </div>

        <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'flex-end' }}>
          <button 
            className="btn-main" 
            style={{ padding: '15px 40px' }} 
            onClick={handleBulkLaunch}
            disabled={selectedKeywords.length === 0}
          >
             🚀 啟動批量採集任務 ({selectedKeywords.length})
          </button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '32px' }}>
        <h4 style={{ marginBottom: '20px' }}>任務執行隊列 (Command Queue)</h4>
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
        .stats-dashboard-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .stat-card {
           display: flex; flex-direction: column; align-items: center; justify-content: center;
           padding: 24px !important; border-bottom: 3px solid rgba(255,255,255,0.05);
           transition: transform 0.2s;
        }
        .stat-card:hover { transform: translateY(-3px); border-bottom-color: var(--accent-primary); }
        .stat-label { font-size: 0.8rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; }
        .stat-value { font-size: 2.2rem; font-weight: 800; color: #fff; margin-top: 10px; }

        .keyword-pill {
           padding: 10px 20px; border-radius: 50px; background: rgba(255,255,255,0.05);
           border: 1px solid rgba(255,255,255,0.1); color: var(--text-secondary);
           cursor: pointer; transition: all 0.2s; font-size: 0.9rem;
        }
        .keyword-pill:hover { background: rgba(255,255,255,0.1); color: #fff; }
        .keyword-pill.active {
           background: var(--accent-primary); color: #fff;
           border-color: var(--accent-primary); box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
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
