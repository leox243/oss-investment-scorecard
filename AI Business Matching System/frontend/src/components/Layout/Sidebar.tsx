import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'search', label: '商務發現 Search', icon: '🔍' },
    { id: 'profile', label: '公司維護 Profile', icon: '🏢' },
    { id: 'admin', label: '後台管理 Admin', icon: '⌨️' },
  ];

  return (
    <div className="glass-card" style={{ 
      width: 'var(--sidebar-width)', 
      height: 'calc(100vh - 40px)', 
      margin: '20px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed'
    }}>
      <div className="title-font" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem', textAlign: 'center', color: '#60a5fa' }}>
        AI BIZ MATCH
      </div>
      
      <div style={{ flex: 1 }}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              padding: '12px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'var(--transition-fast)',
              background: activeTab === item.id ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
              color: activeTab === item.id ? 'var(--primary)' : 'var(--text-secondary)',
              border: activeTab === item.id ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent'
            }}
          >
            <span>{item.icon}</span>
            <span style={{ fontWeight: activeTab === item.id ? 600 : 400 }}>{item.label}</span>
          </div>
        ))}
      </div>

      <button className="btn-ghost" onClick={onLogout} style={{ width: '100%', marginTop: 'auto' }}>
        登出 Logout
      </button>
    </div>
  );
};

export default Sidebar;
