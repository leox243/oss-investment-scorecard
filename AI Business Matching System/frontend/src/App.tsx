import { useState, useEffect } from 'react';
import './index.css';

// Components
import Sidebar from './components/Layout/Sidebar';
import AIAgentLog from './components/Layout/AIAgentLog';

// Pages
import AuthPage from './pages/Auth';
import DiscoveryPage from './pages/Discovery';
import ProfilePage from './pages/Profile';
import AdminPage from './pages/Admin';

export default function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [activeTab, setActiveTab] = useState('search');

  // Sync token to API service is handled via interceptors in api.ts
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (!token) {
    return <AuthPage onLoginSuccess={(t) => setToken(t)} />;
  }

  return (
    <div className="app-layout">
      {/* Sidebar - Fixed Position */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      
      {/* Main Content - Padded from Sidebar */}
      <div className="main-content" style={{ marginLeft: 'calc(var(--sidebar-width) + 40px)' }}>
        {activeTab === 'search' && <DiscoveryPage />}
        {activeTab === 'profile' && <ProfilePage />}
        {activeTab === 'admin' && <AdminPage />}
      </div>

      {/* Persistent AI Agent Visual */}
      <AIAgentLog />
    </div>
  );
}
