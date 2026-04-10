# Integration / Notification 子系統規格

## 職責範圍
- **Email 通知**：處理正式的商務聯繫郵件。
- **安全過濾**：發信前最後確認該使用者是否在黑名單或超額。
- Webhook 接入點。

## 建議技術
- n8n (外圍自動化)。
- FastAPI Webhook Adapter。