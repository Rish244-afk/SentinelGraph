import sys
sys.path.insert(0, "E:/SentinelGraph")
from scripts.generate_member3_report_pdf import build_report_html

html = build_report_html()
body_idx = html.find("<body>")
print("=== FIRST 1800 CHARACTERS INSIDE <body> ===")
print(html[body_idx + 6:body_idx + 2200])
