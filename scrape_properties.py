#!/usr/bin/env python3
"""Render Javeria's Evolate page in headless Chromium (listings are injected by JS into
#divListingsBox, so plain requests/BeautifulSoup can't see them) and write properties.json.
Also logs every XHR/fetch URL it sees — if one of them is a JSON listings API, we can
switch to calling that directly (faster and more reliable)."""
import json, re, sys, datetime
from playwright.sync_api import sync_playwright

URL = "https://www.evolate.co.za/estate-agent/javeria-akhtar"
PRICE = re.compile(r"R\s?\d[\d\s,\u00a0]*(?:\s?(?:pm|p/m|per month))?", re.I)

EXTRACT_JS = """
() => {
  const box = document.querySelector('#divListingsBox');
  if (!box) return [];
  const seen = new Set(), out = [];
  box.querySelectorAll('a[href]').forEach(a => {
    const href = a.href;
    if (!href || seen.has(href) || href.startsWith('javascript') || href.endsWith('#')) return;
    const card = a.closest('.card, article, li, [class*=col-]') || a;
    const text = (card.innerText || a.innerText || '').split('\\n').map(s => s.trim()).filter(Boolean);
    seen.add(href);
    out.push({ href, lines: text.slice(0, 12) });
  });
  return out;
}
"""

def main():
    api_calls = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        ctx = browser.new_context(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
            locale="en-ZA")
        page = ctx.new_page()
        page.on("response", lambda r: api_calls.append(f"{r.request.resource_type} {r.status} {r.url}")
                if r.request.resource_type in ("xhr", "fetch") else None)
        try:
            page.goto(URL, wait_until="networkidle", timeout=60000)
            page.wait_for_selector("#divListingsBox a[href]", timeout=30000)
            for _ in range(4):                       # nudge lazy-loading
                page.mouse.wheel(0, 4000); page.wait_for_timeout(800)
            raw = page.evaluate(EXTRACT_JS)
        except Exception as e:
            print("Render failed:", e)
            raw = []
        finally:
            print("--- XHR/fetch calls seen ---"); print("\n".join(api_calls) or "(none)")
            browser.close()

    props = []
    for item in raw:
        lines = item["lines"]
        price = next((m.group(0).strip() for l in lines if (m := PRICE.search(l))), "")
        title = next((l for l in lines if not PRICE.fullmatch(l.strip()) and len(l) > 3), "")
        props.append({"title": title[:70], "suburb": "", "price": price, "url": item["href"]})
    props = props[:40]

    if not props:
        print("No listings extracted — leaving properties.json unchanged. Check the XHR list above.")
        sys.exit(0)
    with open("properties.json", "w", encoding="utf-8") as f:
        json.dump({"updated": datetime.datetime.utcnow().isoformat() + "Z", "properties": props},
                  f, indent=2, ensure_ascii=False)
    print(f"Wrote {len(props)} properties")

if __name__ == "__main__":
    main()
