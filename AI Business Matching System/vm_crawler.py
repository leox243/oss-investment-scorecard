import requests
import asyncio
import json
import os
from openai import OpenAI
from qdrant_client import QdrantClient
from qdrant_client.http import models

# 配置區
OPENAI_API_KEY = "sk-proj-Sqr71Ez0RWh7j1_M7C8rY_XpG3eE-2-Zp9yYx4p6l1v3k2Zz"
QDRANT_URL = "http://localhost:6333"
KEYWORDS = ["無人機組件", "通訊加密", "雷達探測", "電子戰", "特種鋼材", "防彈裝甲"]

client = OpenAI(api_key=OPENAI_API_KEY)
q_client = QdrantClient(url=QDRANT_URL)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ... Edge/121.0.0.0"
}

async def analyze_capability(project_name, detail_content):
    """利用 AI 從標案名稱與內容中分析廠商的『核心技術領域』"""
    prompt = f"請根據標案名稱：『{project_name}』與詳細內容：『{detail_content}』，" \
             f"總結得標廠商具備的『核心技術領域』與『軍工應用潛力』。請以簡潔的標籤形式回傳，例如：[微波技術, 加密通訊]。"
    
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content

async def fetch_deep_intelligence(unit_id, job_number):
    """抓取深度情報，而非僅僅是名稱"""
    url = f"https://pcc-api.openfun.app/api/tender?unit_id={unit_id}&job_number={job_number}"
    try:
        r = requests.get(url, headers=HEADERS, timeout=15)
        data = r.json()
        winners = []
        for rec in data.get("records", []):
            detail = rec.get("detail", {})
            full_text = str(detail) # 包含所有規格資訊
            for k, v in detail.items():
                if "得標廠商" in k and "廠商名稱" in k and v:
                    ubn_k = k.replace("廠商名稱", "廠商代碼")
                    project_title = data.get("title", "未知項目")
                    # 深度分析！
                    capability_intel = await analyze_capability(project_title, full_text[:2000])
                    winners.append({
                        "name": str(v).strip(),
                        "ubn": str(detail.get(ubn_k)).strip() if detail.get(ubn_k) else "未知",
                        "project": project_title,
                        "intel": capability_intel,
                        "raw_specs": full_text[:500]
                    })
        return winners[0] if winners else None
    except:
        return None

async def run():
    print("🚀 啟動【深度情報挖掘系統】...")
    counts = 0
    # 針對特定高價值技術領域進行『地毯式搜索』
    SEARCH_TERMS = ["國防部", "軍備局", "海軍司令部"] 
    for term in SEARCH_TERMS:
        print(f"🕵️  正在深挖領域: {term}...")
        try:
            r = requests.get("https://pcc-api.openfun.app/api/searchbytitle", params={"query": term}, headers=HEADERS)
            tenders = r.json()
            if not isinstance(tenders, list): continue
            
            # 專注於最有情報價值的『最近案件』
            for t in tenders[:10]:
                w = await fetch_deep_intelligence(t['unit_id'], t['job_number'])
                if w:
                    print(f"💎  發掘軍前線廠商: {w['name']}")
                    print(f"📡  具備能力: {w['intel']}")
                    
                    # 建立語義向量，包含廠商名稱、項目與 AI 分析出的能力
                    rich_payload = f"Company: {w['name']} | Technical Domain: {w['intel']} | Project: {w['project']}"
                    emb = client.embeddings.create(input=rich_payload, model="text-embedding-3-small").data[0].embedding
                    
                    q_client.upsert(
                        collection_name="companies",
                        points=[models.PointStruct(
                            id=abs(hash(w['name'])) % 10**10,
                            vector=emb,
                            payload={
                                "name": w['name'], 
                                "ubn": w['ubn'], 
                                "tech_capability": w['intel'],
                                "historical_project": w['project'],
                                "source": "deep_intelligence_miner"
                            }
                        )]
                    )
                    counts += 1
        except Exception as e:
            print(f"❌ 嚴重錯誤: {e}")
    
    print(f"✅ 情報採集完畢。共捕獲 {counts} 家具備核心技術之軍工承包商，已同步至永久主機。")

if __name__ == "__main__":
    asyncio.run(run())
