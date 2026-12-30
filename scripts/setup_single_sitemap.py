import os
import re
import datetime
import xml.etree.ElementTree as ET

BASE_DIR = "/home/techiedevang/akturesults"

extra_sitemaps = [
    "sitemap-main.xml",
    "sitemap-colleges.xml",
    "sitemap-syllabus.xml",
    "sitemap-all.xml",
    "sitemap_index.xml"
]
for sm in extra_sitemaps:
    path = os.path.join(BASE_DIR, sm)
    if os.path.exists(path):
        os.remove(path)
        print(f"Deleted {sm}")

today = datetime.datetime.now().strftime("%Y-%m-%d")
dummy_subjects_pattern = re.compile(r"subject-bcs-3(2[1-9]|[3-5][0-9]|60)")

pages = []
skipped_noindex = 0
for root, dirs, files in os.walk(BASE_DIR):
    if any(p in root for p in [".git", ".system_generated", "node_modules", "scratch", "templates"]):
        continue
    for f in sorted(files):
        if f.endswith(".html"):
            full_path = os.path.join(root, f)
            rel = os.path.relpath(full_path, BASE_DIR).replace("\\", "/")
            if rel.startswith("./"):
                rel = rel[2:]

            if rel in ("404.html", "offline.html") or rel.startswith("templates/"):
                continue
            if dummy_subjects_pattern.search(rel):
                continue

            with open(full_path, "r", encoding="utf-8", errors="ignore") as hf:
                raw = hf.read()
            if 'http-equiv="refresh"' in raw.lower() or re.search(r'<meta[^>]+noindex', raw, re.I):
                skipped_noindex += 1
                continue

            if rel == "index.html":
                url = "https://www.akturesults.in/"
                priority = "1.0"
                changefreq = "daily"
            elif rel.endswith("/index.html"):
                folder = rel[:-len("index.html")]
                url = f"https://www.akturesults.in/{folder}"
                priority = "0.8"
                changefreq = "weekly"
            elif rel == "trending-aktu-guides-2026-27.html" or rel.startswith("tools/") or rel in ["grade-calculator.html", "attendance-calculator.html", "calculators.html", "check-result.html", "percentage-calculator.html"]:
                url = f"https://www.akturesults.in/{rel}"
                priority = "0.9"
                changefreq = "weekly"
            elif rel.startswith(("colleges/profiles/", "syllabus/", "notes/")):
                url = f"https://www.akturesults.in/{rel}"
                priority = "0.8"
                changefreq = "monthly"
            elif rel.startswith(("admissions/", "results/", "exams/", "placements/", "blog/", "resources/")):
                url = f"https://www.akturesults.in/{rel}"
                priority = "0.8"
                changefreq = "weekly"
            else:
                url = f"https://www.akturesults.in/{rel}"
                priority = "0.7"
                changefreq = "monthly"

            pages.append({"url": url, "lastmod": today, "changefreq": changefreq, "priority": priority})

lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
]
for p in pages:
    lines.append('  <url>')
    lines.append(f'    <loc>{p["url"]}</loc>')
    lines.append(f'    <lastmod>{p["lastmod"]}</lastmod>')
    lines.append(f'    <changefreq>{p["changefreq"]}</changefreq>')
    lines.append(f'    <priority>{p["priority"]}</priority>')
    lines.append('  </url>')
lines.append('</urlset>')

xml_str = "\n".join(lines)
ET.fromstring(xml_str)
sitemap_path = os.path.join(BASE_DIR, "sitemap.xml")
with open(sitemap_path, "w", encoding="utf-8") as f:
    f.write(xml_str)
print(f"Generated clean sitemap.xml with {len(pages)} indexable URLs (skipped {skipped_noindex} noindex/redirect files).")
