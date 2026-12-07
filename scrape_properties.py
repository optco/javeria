#!/usr/bin/env python3
"""Scrape Javeria's listings from Evolate and write properties.json.
Strategy (first that yields results wins): JSON-LD -> __NEXT_DATA__ -> link heuristics.
Selectors are generic because the page structure hasn't been inspected — tune if needed."""
import json, re, sys, datetime
from urllib.parse import urljoin
import requests
from bs4 import BeautifulSoup

URL = "https://www.evolate.co.za/estate-agent/javeria-akhtar"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Accept-Language": "en-ZA,en;q=0.9",
}
PRICE = re.compile(r"R\s?\d[\d\s,\u00a0]*(?:\s?pm|\s?p/m)?", re.I)

def from_jsonld(soup):
    out = []
    for tag in soup.find_all("script", type="application/ld+json"):
        try:
            data = json.loads(tag.string or "")
        except Exception:
            continue
        for node in (data if isinstance(data, list) else [data]):
            for el in (node.get("itemListElement", []) if isinstance(node, dict) else []):
                it = el.get("item", el)
                if it.get("url"):
                    offer = it.get("offers") or {}
                    price = offer.get("price")
                    out.append({"title": it.get("name", ""), "suburb": "",
                                "price": f"R {int(float(price)):,}".replace(",", " ") if price else "",
                                "url": it["url"]})
    return out

def from_links(soup):
    out, seen = [], set()
    for a in soup.find_all("a", href=True):
        href = a["href"]
        if not re.search(r"/(property|properties|listing|for-sale|to-rent)/[^/]+", href):
            continue
        url = urljoin(URL, href)
        if url in seen or url.rstrip("/") == URL.rstrip("/"):
            continue
        text = " ".join(a.get_text(" ", strip=True).split())
        card = a.find_parent(["article", "li", "div"]) or a
        card_text = " ".join(card.get_text(" ", strip=True).split())
        m = PRICE.search(card_text)
        if not text and not m:
            continue
        seen.add(url)
        title = PRICE.sub("", text).strip(" -·|") or url.rstrip("/").split("/")[-1].replace("-", " ").title()
        out.append({"title": title[:70], "suburb": "", "price": m.group(0).strip() if m else "", "url": url})
    return out

def main():
    r = requests.get(URL, headers=HEADERS, timeout=30)
    if r.status_code != 200:
        print(f"Fetch failed: HTTP {r.status_code} (site may be blocking bots). Leaving properties.json unchanged.")
        sys.exit(0)
    soup = BeautifulSoup(r.text, "html.parser")
    props = from_jsonld(soup) or from_links(soup)
    if not props:
        print("No listings found — selectors need tuning. Leaving properties.json unchanged.")
        sys.exit(0)
    props = props[:40]
    with open("properties.json", "w", encoding="utf-8") as f:
        json.dump({"updated": datetime.datetime.utcnow().isoformat() + "Z", "properties": props},
                  f, indent=2, ensure_ascii=False)
    print(f"Wrote {len(props)} properties")

if __name__ == "__main__":
    main()
