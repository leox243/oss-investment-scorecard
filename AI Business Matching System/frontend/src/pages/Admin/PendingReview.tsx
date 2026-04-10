import { useState } from 'react';

export default function PendingReview() {
  const [pendingItems, setPendingItems] = useState([
    { id: 1, name: '隆基營造有限公司 (重複紀錄)', source: '自動掃描', reason: '多個 ID 衝突', ingested_at: '2026-04-10' },
    { id: 2, name: '恩典室內裝修', source: 'TFDA 匯入', reason: '查無統編', ingested_at: '2026-04-10' },
    { id: 3, name: '宏昱工程行', source: '標案發現', reason: 'GCIS 名稱不匹配', ingested_at: '2026-04-10' }
  ]);

  const handleResolve = (id: number) => {
    // Mock resolve
    setPendingItems(prev => prev.filter(item => item.id !== id));
    alert('已成功修復並併入正式資料庫 (UBN 驗證成功)');
  };

  return (
    <div className="pending-review-container fade-in">
      <div className="glass-card" style={{ padding: '30px' }}>
        <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          待核對廠商隊列 <span className="badge warning">{pendingItems.length}</span>
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
          以下廠商在採集過程中無法自動解析出確切統編。管理員核對前，這些資料 **不會** 出現在公開搜尋結果中。
        </p>

        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>原始名稱</th>
                <th>來源</th>
                <th>未核對原因</th>
                <th>時間</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {pendingItems.map(item => (
                <tr key={item.id}>
                  <td className="bold">{item.name}</td>
                  <td><span className="source-tag">{item.source}</span></td>
                  <td><span className="reason-tag">{item.reason}</span></td>
                  <td>{item.ingested_at}</td>
                  <td className="actions">
                    <button className="btn-small primary" onClick={() => handleResolve(item.id)}>🔍 手動核對</button>
                    <button className="btn-small danger">🗑️ 刪除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pendingItems.length === 0 && <p className="empty-msg">目前沒有待處理項目。數據非常乾淨！</p>}
        </div>
      </div>

      <style>{`
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }
        .admin-table th {
          text-align: left;
          padding: 15px;
          border-bottom: 2px solid rgba(255,255,255,0.05);
          color: var(--text-secondary);
          font-weight: 500;
        }
        .admin-table td {
          padding: 20px 15px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .bold { font-weight: 600; color: #fff; }
        .source-tag {
          padding: 4px 8px;
          background: rgba(255,255,255,0.05);
          border-radius: 6px;
          font-size: 0.85rem;
        }
        .reason-tag {
          color: #fbbf24;
          font-size: 0.85rem;
        }
        .badge {
          padding: 2px 8px;
          background: #fbbf24;
          color: #000;
          border-radius: 99px;
          font-size: 0.8rem;
        }
        .btn-small {
          padding: 6px 12px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-size: 0.85rem;
          margin-right: 5px;
          transition: all 0.2s;
        }
        .btn-small.primary { background: var(--accent-primary); color: white; }
        .btn-small.danger { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.2); }
        .btn-small:hover { transform: scale(1.05); opacity: 0.9; }
        .empty-msg { text-align: center; padding: 40px; color: var(--text-secondary); font-style: italic; }
      `}</style>
    </div>
  );
}
