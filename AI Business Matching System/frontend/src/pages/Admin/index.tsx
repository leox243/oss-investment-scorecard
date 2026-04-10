import { useState, useEffect } from 'react';
import './Admin.css';

// Components
import DiscoveryTasks from './DiscoveryTasks';
import IntelligenceHub from './IntelligenceHub';
import PendingReview from './PendingReview';

export default function AdminPage() {
  const [activeSubTab, setActiveSubTab] = useState('discovery');
  const [stats, setStats] = useState({
    totalCompanies: 0,
    ubnCoverage: 0,
    pendingItems: 0,
    activeTasks: 0
  });

  useEffect(() => {
    // Mock fetching stats from API
    setStats({
      totalCompanies: 306,
      ubnCoverage: 100,
      pendingItems: 5,
      activeTasks: 2
    });
  }, []);

  return (
    <div className="admin-page fade-in">
      <header className="admin-header">
        <div className="header-content">
          <h1>產業情報指揮中心</h1>
          <p>控制數據採集任務、核對待辨識廠商與管理產業信用證據</p>
        </div>
        
        <div className="admin-stats-grid">
          <div className="stat-card glass-card">
            <span className="stat-label">總廠商數</span>
            <span className="stat-value">{stats.totalCompanies}</span>
          </div>
          <div className="stat-card glass-card">
            <span className="stat-label">統編覆蓋率</span>
            <span className="stat-value">{stats.ubnCoverage}%</span>
          </div>
          <div className="stat-card glass-card warning">
            <span className="stat-label">待核對項目</span>
            <span className="stat-value">{stats.pendingItems}</span>
          </div>
          <div className="stat-card glass-card info">
            <span className="stat-label">執行中任務</span>
            <span className="stat-value">{stats.activeTasks}</span>
          </div>
        </div>
      </header>

      <nav className="admin-nav glass-card">
        <button 
          className={activeSubTab === 'discovery' ? 'active' : ''} 
          onClick={() => setActiveSubTab('discovery')}
        >
          🔍 發現任務 (Discovery)
        </button>
        <button 
          className={activeSubTab === 'intelligence' ? 'active' : ''} 
          onClick={() => setActiveSubTab('intelligence')}
        >
          💎 情報與證據 (Intel)
        </button>
        <button 
          className={activeSubTab === 'pending' ? 'active' : ''} 
          onClick={() => setActiveSubTab('pending')}
        >
          ⚖️ 待核對清單 (Pending)
        </button>
        <button 
          className={activeSubTab === 'risk' ? 'active' : ''} 
          onClick={() => setActiveSubTab('risk')}
        >
          🛡️ 風險監控 (Risk)
        </button>
      </nav>

      <main className="admin-content-area">
        {activeSubTab === 'discovery' && <DiscoveryTasks />}
        {activeSubTab === 'intelligence' && <IntelligenceHub />}
        {activeSubTab === 'pending' && <PendingReview />}
        {activeSubTab === 'risk' && (
          <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
            <h3>正在對接 PCC 停權名單...</h3>
            <p style={{ color: 'var(--text-secondary)' }}>此模塊將顯示具備停權紀錄與 LawPlayer 負面評分的廠商。</p>
          </div>
        )}
      </main>
    </div>
  );
}
