# Interaction / Rating 子系統規格

## 目標
管理收藏、聯繫請求與評分，並執行嚴格的流量管制。

## 職責範圍
- 收藏與興趣標記 (Interested)。
- **發信限制 (Rate Limiting)**：檢查使用者每日聯繫額度。
- **後台配置**：管理員可動態調整發信上限。

## 核心資料表
### daily_interaction_limits
- user_id / company_id
- **count_today**: 今日已點擊發信次數
- **limit_config**: 該用戶的上限值 (預設 5)

## API
- POST /interests (點擊聯繫)
- **PUT /configs/limits**: (Admin Only) 修改發信限制