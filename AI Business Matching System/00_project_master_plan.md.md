# AI 商務需求媒合系統 v2：總體規劃與架構說明

## 一、 系統願景
建立一個低門檻、跨語言的商務媒合平台，讓中小企業 (SMB) 能透過自然語言描述需求，由 AI 進行結構化分析並從資料池中精準匹配合作夥伴。

## 二、 核心技術架構
* **核心開發框架**：Python 3.11+ (FastAPI)。
* **多語系支援**：AI Orchestrator 負責將中/英/日等語言標籤標準化，並使用多語系 Embedding 進行語意匹配。
* **防蟑螂機制**：基於 Redis 的流量控制，限制每日發信數量（預設 5 封），並針對異常 IP/ID 進行管制。
* **部署環境**：Oracle Ampere A1 VM (Docker Compose)。

## 三、 子系統開發順序 (Step-by-Step)
1. **環境與基礎建設**：配置 Docker、PostgreSQL、Redis 與 Qdrant。
2. **身分與安全 (Identity)**：建立使用者體系並紀錄 IP 以利防範蟑螂。
3. **公司資料 (Company Profile)**：實作自然語言建檔與 AI 自動填充。
4. **搜尋與匹配 (Search & Match)**：達成跨語言的精準召回與規則排序。
5. **互動與流量管制 (Interaction)**：執行發信額度限制與後台動態調整。
6. **AI 協調 (AI Orchestrator)**：生成推薦理由與 Intent 結構化。