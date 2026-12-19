from pathlib import Path
import shutil
import subprocess
import sys

base = Path(__file__).resolve().parent
html = base / "ملخص-المشروع.html"
pdf = base / "ملخص-المشروع.pdf"

candidates = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]
browser = next((p for p in candidates if Path(p).exists()), None)
if not browser:
    browser = shutil.which("chrome") or shutil.which("msedge") or shutil.which("chromium")

if not browser:
    print("لم يتم العثور على Chrome أو Edge أو Chromium.", file=sys.stderr)
    sys.exit(2)

url = html.resolve().as_uri()
cmd = [
    browser,
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--print-to-pdf=" + str(pdf),
    "--no-pdf-header-footer",
    url,
]
result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
if result.returncode != 0:
    print(result.stderr[-4000:], file=sys.stderr)
    sys.exit(result.returncode)
if not pdf.exists() or pdf.stat().st_size == 0:
    print("لم يتم إنشاء ملف PDF.", file=sys.stderr)
    sys.exit(3)
print(pdf)
