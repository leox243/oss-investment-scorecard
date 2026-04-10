import { useState } from 'react';

export default function IntelligenceHub() {
  const [dragActive, setDragActive] = useState(false);
  const [mapping, setMapping] = useState({ ubn: '', credit: '', source: '' });
  const [step, setStep] = useState(1); // 1: Upload, 2: Map, 3: Processing

  const handleDrag = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const onFileUpload = () => {
    // Mock upload success
    setStep(2);
  };

  return (
    <div className="intelligence-hub-container fade-in">
      <div className="glass-card" style={{ padding: '30px', marginBottom: '30px' }}>
        <h3>批次情報匯入站 (Flexible Importer)</h3>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
          支援 Excel/CSV 格式。您可以匯入廠商名單（如 TFDA 醫材、ISO 認證），系統會自動比對統編並掛載情報。
        </p>

        <div className="import-workflow" style={{ marginTop: '30px' }}>
          {step === 1 && (
            <div 
              className={`upload-zone ${dragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={(e) => { handleDrag(e); onFileUpload(); }}
            >
              <div className="upload-icon">📄</div>
              <p>拖放檔案至此處，或 <button className="link-btn">點擊瀏覽</button></p>
              <span className="file-hint">支援 .xlsx, .csv 檔案 (大於 10,000 筆建議分批上傳)</span>
            </div>
          )}

          {step === 2 && (
            <div className="mapping-zone fade-in">
              <h4 style={{ color: '#fff', marginBottom: '20px' }}>欄位映射 (Column Mapping)</h4>
              <div className="mapping-grid">
                <div className="mapping-item">
                  <label>公司名稱 / 統編 (UBN):</label>
                  <select defaultValue="columnA">
                    <option value="columnA">廠商代碼 (Column A)</option>
                    <option value="columnB">廠商名稱 (Column B)</option>
                  </select>
                </div>
                <div className="mapping-item">
                  <label>情報內容 (Credit Info):</label>
                  <select defaultValue="columnC">
                    <option value="columnC">證照名稱 (Column C)</option>
                    <option value="columnD">停權案由 (Column D)</option>
                  </select>
                </div>
                <div className="mapping-item">
                  <label>情報來源名稱:</label>
                  <input type="text" placeholder="例如: TFDA 2024 廠商名錄" />
                </div>
              </div>
              <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
                <button className="btn-main" onClick={() => setStep(3)}>🚀 開始處理並掛載情報</button>
                <button className="btn-outline" onClick={() => setStep(1)}>取消</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="processing-zone fade-in" style={{ textAlign: 'center', padding: '40px' }}>
              <div className="spinner"></div>
              <h4 style={{ color: '#fff', marginTop: '20px' }}>正在解析統編並併入情報圖譜...</h4>
              <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
                系統正在調用 GCIS 與 LawPlayer 進行背景核對。處理進度: 68%
              </p>
              <button className="btn-outline" style={{ marginTop: '30px' }} onClick={() => setStep(1)}>完成並返回</button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .upload-zone {
          border: 2px dashed rgba(255,255,255,0.1);
          border-radius: 20px;
          padding: 60px;
          text-align: center;
          background: rgba(255,255,255,0.02);
          transition: all 0.3s;
        }
        .upload-zone.active { border-color: var(--accent-primary); background: rgba(99, 102, 241, 0.05); }
        .upload-icon { font-size: 3rem; margin-bottom: 20px; }
        .link-btn { background: none; border: none; color: var(--accent-primary); font-weight: 600; cursor: pointer; text-decoration: underline; }
        .file-hint { display: block; margin-top: 15px; font-size: 0.85rem; color: var(--text-secondary); }
        
        .mapping-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px; }
        .mapping-item { display: flex; flex-direction: column; gap: 8px; }
        .mapping-item label { font-size: 0.9rem; color: var(--text-secondary); }
        .mapping-item select, .mapping-item input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          padding: 12px;
          border-radius: 10px;
          outline: none;
        }

        .btn-main { background: var(--accent-primary); color: #fff; border: none; padding: 12px 30px; border-radius: 12px; font-weight: 600; cursor: pointer; }
        .btn-outline { background: transparent; color: #fff; border: 1px solid rgba(255,255,255,0.2); padding: 12px 30px; border-radius: 12px; font-weight: 600; cursor: pointer; }

        .spinner {
          width: 50px; height: 50px; border: 4px solid rgba(99, 102, 241, 0.1);
          border-top-color: var(--accent-primary); border-radius: 50%;
          animation: spin 1s linear infinite; margin: 0 auto;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
