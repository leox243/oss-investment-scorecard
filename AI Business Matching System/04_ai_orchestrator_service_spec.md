# AI Orchestrator 子系統規格

## 目標
集中管理 LLM 呼叫，處理多語系標準化與 Intent 結構化。

## 職責範圍
- **多語系標準化**：將各國語言轉為統一的系統標籤 (如：中文「通路」-> Distribution)。
- **JSON Schema 驗證**：強制要求輸出為 JSON，禁止自由文字污染。
- 匹配理由與補問問題生成。

## API
- POST /ai/structure-intent (多語系輸入 -> 標準 Intent)
- POST /ai/generate-match-reason (理由生成)