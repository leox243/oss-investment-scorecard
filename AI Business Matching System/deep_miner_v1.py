import asyncio
import httpx
import os
import json
import time
from playwright.async_api import async_playwright

# --- 戰略配置 ---
API_BASE = "http://localhost:8000/api/v1/admin/intelligence"
WORKER_ID = "vm_deep_hunter_01"

async def scrape_pcc_logic(page, keyword):
    """PCC 採集核心邏輯 - 精確提取得標廠商"""
    results = []
    try:
        # 使用政府採集入口
        url = f"https://web.pcc.gov.tw/prkms/tender/common/notice/redirectPublic?originalSubId={keyword}"
        await page.goto(url, timeout=60000)
        await page.wait_for_timeout(3000) # 給予渲染時間

        # 搜尋結果表格
        rows = await page.query_selector_all("tr")
        for row in rows:
            text = await row.inner_text()
            # 偵測「決標」關鍵字與內容
            if "決標" in text and ("公告" in text or "結果" in text):
                # 嘗試提取可能是廠商名稱的區塊
                cells = await row.query_selector_all("td")
                for cell in cells:
                    cell_text = (await cell.inner_text()).strip()
                    if len(cell_text) > 4 and ("公司" in cell_text or "行" in cell_text or "廠" in cell_text):
                        if cell_text not in [r['name'] for r in results]:
                            results.append({
                                "name": cell_text,
                                "source_type": "pcc_search",
                                "intel": [{"type": "tender", "description": f"於【{keyword}】搜索中發現關聯之得標廠商", "source": "PCC-Viewer"}]
                            })
        return results
    except Exception as e:
        print(f"   ⚠️ 採集過程異常: {e}")
        return []

async def run_worker():
    print(f"🛡️ 軍事級情報 Worker [{WORKER_ID}] 已部署。")
    print(f"📡 目標指揮中心: {API_BASE}")
    
    while True:
        try:
            # 1. 任務認領 (Polling)
            async with httpx.AsyncClient(timeout=30.0) as client:
                resp = await client.get(f"{API_BASE}/tasks/poll?worker_id={WORKER_ID}")
                if resp.status_code == 204:
                    await asyncio.sleep(15)
                    continue
                
                job = resp.json()
                task_id = job['id']
                kw = job['keyword']
                print(f"🎯 鎖定任務 #{task_id} -> 關鍵字: {kw}")

                # 2. 發動 Playwright 引擎
                task_results = []
                async with async_playwright() as p:
                    browser = await p.chromium.launch(headless=True)
                    context = await browser.new_context(user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
                    page = await context.new_page()
                    
                    print(f"   ⛏️ 正在深挖數據: {kw} ...")
                    task_results = await scrape_pcc_logic(page, kw)
                    
                    await browser.close()

                # 3. 戰果回報
                async with httpx.AsyncClient() as client:
                    report_data = {
                        "results": task_results,
                        "summary": f"完成 {kw} 採集。共成功鎖定 {len(task_results)} 家關聯廠商。"
                    }
                    await client.post(f"{API_BASE}/tasks/{task_id}/result", json=report_data)
                
                print(f"✅ 任務 #{task_id} 已解繳。捕獲對象: {len(task_results)}")

        except Exception as e:
            print(f"❌ 通訊或邏輯故障: {e}")
            await asyncio.sleep(10)

if __name__ == "__main__":
    try:
        asyncio.run(run_worker())
    except KeyboardInterrupt:
        print("停止採集。")
