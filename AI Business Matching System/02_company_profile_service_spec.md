# Company Profile 子系統規格

## 目標
管理公司基本資料、能力標籤及 Agent 權限，支援自然語言輸入自動解析。

## 職責範圍
- 公司基本資料 CRUD 與能力摘要。
- **AI 自動填充 (Auto-fill)**：接收使用者自然語言描述，透過 AI 轉為結構化欄位。
- **Agent Policy**：定義哪些欄位可被 AI 讀取或交換。

## 核心資料表
### company_profiles
- company_id, summary, capability_tags, industry_tags
- **raw_input_log**: 存儲使用者原始自然語言描述
- **document_metadata**: 預留未來 OCR 解析檔案後的關聯資料

## API
- GET /companies/{id}
- PUT /companies/{id}/profile
- **POST /companies/{id}/profile/auto-generate**: 透過文字描述自動產生標籤