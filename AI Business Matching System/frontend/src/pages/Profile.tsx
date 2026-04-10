import React, { useState } from 'react';
import { companyService } from '../services/api';

const ProfilePage: React.FC = () => {
  const [description, setDescription] = useState('');
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!description) return;
    setLoading(true);
    try {
      const res = await companyService.generateProfile(description);
      setProfile(res.data);
    } catch (e: any) {
      alert('Error: ' + (e.response?.data?.detail || e.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', fontWeight: 700 }}>公司維護 <span style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', fontWeight: 400 }}>Company Profile</span></h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>維護您的公司資訊，讓 AI 更精準地為您媒合潛在商機。</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', alignItems: 'start' }}>
        <div className="glass-card" style={{ padding: '32px' }}>
          <h2 style={{ marginTop: 0, fontSize: '1.5rem', marginBottom: '20px' }}>AI 自動填寫</h2>
          <div className="input-group">
            <label className="label">請輸入公司介紹或簡介 (自然語言)</label>
            <textarea 
              className="input-base" 
              placeholder="我們是一家專注於環保布料研發的台中廠商，擁有專利的回收技術，服務過多家國際戶外品牌..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ minHeight: '180px', resize: 'vertical', lineHeight: 1.6 }}
            />
          </div>
          <button className="btn-primary" onClick={handleGenerate} disabled={loading} style={{ width: '100%' }}>
            {loading ? 'AI 正從描述中提取關鍵資訊...' : '✨ 透過 AI 生成公司履歷'}
          </button>
        </div>

        <div className="glass-card" style={{ padding: '32px', minHeight: '400px' }}>
          <h2 style={{ marginTop: 0, fontSize: '1.5rem', marginBottom: '24px' }}>預覽 Profile Preview</h2>
          
          {profile ? (
            <div>
              <div style={{ marginBottom: '24px' }}>
                <div style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '4px' }}>公司名稱 Company Name</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{profile.name}</div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '4px' }}>專業摘要 Summary</div>
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{profile.summary}</div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>產業與能力標籤 Tags</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                   {profile.industry_tags?.map((t: string) => <span key={t} className="tag tag-industry">{t}</span>)}
                   {profile.capability_tags?.map((t: string) => <span key={t} className="tag tag-capability">{t}</span>)}
                </div>
              </div>
              
              <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.1)', color: 'var(--accent)', fontSize: '0.9rem', textAlign: 'center' }}>
                💾 同步完成！您的公司資料已成功更新至向量檢索庫。
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
              <p>左側填寫完畢後，AI 產出的履歷將顯示於此。</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
