import os
import json
from bs4 import BeautifulSoup

existing_files = set()
for root, dirs, files in os.walk("."):
    if ".git" in root or ".system_generated" in root or "node_modules" in root:
        continue
    for file in files:
        rel_path = os.path.relpath(os.path.join(root, file), ".").replace("\\", "/")
        if rel_path.startswith("./"):
            rel_path = rel_path[2:]
        existing_files.add(rel_path)

vercel_redirects = set()
if os.path.exists("vercel.json"):
    with open("vercel.json", "r", encoding="utf-8") as vf:
        for r in json.load(vf).get("redirects", []):
            if "has" not in r:
                vercel_redirects.add(r["source"].lstrip("/"))

broken_links = []
total_links_checked = 0

for html_file in sorted(existing_files):
    if not html_file.endswith(".html") or html_file.startswith("templates/"):
        continue
    with open(html_file, "r", encoding="utf-8", errors="ignore") as f:
        soup = BeautifulSoup(f.read(), "html.parser")

    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        total_links_checked += 1

        if href.startswith(("http://", "https://", "#", "mailto:", "tel:", "javascript:", "whatsapp:")):
            continue

        clean_href = href.split("?")[0].split("#")[0]
        if clean_href in ("", "/"):
            target = "index.html"
        elif clean_href.startswith("/"):
            target = clean_href[1:]
        else:
            file_dir = os.path.dirname(html_file)
            target = os.path.normpath(os.path.join(file_dir, clean_href)).replace("\\", "/")

        resolved = (
            target in existing_files
            or os.path.join(target, "index.html").replace("\\", "/") in existing_files
            or (target.rstrip("/") + "/index.html") in existing_files
            or (target.rstrip("/") + ".html") in existing_files
            or target in vercel_redirects
            or target.rstrip("/") in vercel_redirects
        )

        if not resolved:
            broken_links.append((html_file, href, target))

print(f"Verified {total_links_checked} links across HTML pages.")
if broken_links:
    print(f"Found {len(broken_links)} broken links:")
    for src, href, tgt in broken_links[:25]:
        print(f"  {src} -> {href} (target: {tgt})")
else:
    print("SUCCESS: 0 broken internal links found across all pages + vercel.json routes!")
