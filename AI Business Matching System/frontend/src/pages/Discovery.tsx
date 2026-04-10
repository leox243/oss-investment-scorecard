import React, { useState } from 'react';
import { searchService, interestService } from '../services/api';

const DiscoveryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await searchService.search(query);
      setResults(res.data);
    } catch (e: any) {
      alert('Search Error: ' + (e.response?.data?.detail || e.message));
    } finally {
      setLoading(false);
    }
  };

  const handleContact = async (id: number) => {
    try {
      const res = await interestService.contact(id, "I am interested in your services.");
      alert(res.data.message);
    } catch (e: any) {
       alert('Contact Error: ' + (e.response?.data?.detail || e.message));
    }
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 700 }}>商務發現中心 <span style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', fontWeight: 400 }}>Discovery Center</span></h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>透過 AI 語意搜尋，精準鎖定各行各業最匹配的合作夥伴。</p>
      </div>

      <div className="glass-card" style={{ padding: '32px', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <input 
              className="input-base" 
              placeholder="例如：我想要找能做精密金屬加工，且具備國防產業經驗的廠商..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              style={{ height: '56px', fontSize: '1.1rem' }}
            />
          </div>
          <button className="btn-primary" onClick={handleSearch} disabled={loading} style={{ width: '120px', height: '56px' }}>
            {loading ? '搜尋中...' : '🔍 搜尋'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' }}>
        {results.map((item, idx) => (
          <div key={item.id} className="glass-card fade-in" style={{ padding: '24px', animationDelay: `${idx * 0.1}s`, borderLeft: `4px solid ${item.match_percentage > 80 ? 'var(--accent)' : 'var(--primary)'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{item.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                  <span className="tag" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    {item.match_percentage}% 匹配
                  </span>
                </div>
              </div>
              <button className="btn-primary" style={{ padding: '6px 16px', fontSize: '0.9rem', background: 'var(--accent)' }} onClick={() => handleContact(item.id)}>
                聯繫洽談
              </button>
            </div>

            {item.match_reason && (
              <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.9rem', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.15)' }}>
                ✨ <strong>AI 推薦理由：</strong> {item.match_reason}
              </div>
            )}

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
              {item.summary}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {item.industry_tags?.map((t: string) => <span key={t} className="tag tag-industry">{t}</span>)}
              {item.capability_tags?.map((t: string) => <span key={t} className="tag tag-capability">{t}</span>)}
            </div>

            {item.evidences && item.evidences.length > 0 && (
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
                <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  產業情報與證據
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {item.evidences.map((evt: any, eidx: number) => (
                    <div key={eidx} style={{ 
                      fontSize: '0.85rem', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      color: evt.is_negative ? '#f87171' : '#a5b4fc',
                      background: evt.is_negative ? 'rgba(239, 68, 68, 0.05)' : 'rgba(99, 102, 241, 0.05)',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      border: `1px solid ${evt.is_negative ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)'}`
                    }}>
                      <span>{evt.is_negative ? '🚩' : '📍'}</span>
                      <span style={{ flex: 1 }}>{evt.description}</span>
                      <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>({evt.source})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {!loading && results.length === 0 && (
        <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📡</div>
          <p>準備好開始您的第一場商務發現了嗎？在上方輸入您的需求。</p>
        </div>
      )}
    </div>
  );
};

export default DiscoveryPage;
