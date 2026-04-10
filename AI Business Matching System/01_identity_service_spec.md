# Identity / Tenant 子系統規格

## 目標
負責使用者註冊、登入、公司租戶關聯及基礎安全防護。

## 職責範圍
- 註冊 / 登入 / JWT 驗證 (優先採 FastAPI Users)。
- 使用者與公司綁定 (Owner / Admin / Member 角色)。
- **安全稽核**：紀錄使用者最後登入 IP 與請求頻率。
- **黑名單管理**：針對異常行為的 ID/IP 進行暫時性封鎖。

## 核心資料表
### users
- id, email, hashed_password
- **last_login_ip**: 用於防範蟑螂與安全追蹤
- **status**: active / banned (封鎖狀態)

## API
- POST /auth/register
- POST /auth/login
- GET /me (含權限與公司關聯)