"""Generates the publication-quality academic report PDF.

Renders `submission/SentinelGraph_LA2_Report.md` into a professionally styled HTML document
with embedded publication figures, academic table formatting, and styling,
then compiles it to PDF via headless Chromium / Microsoft Edge.
"""

import os
import subprocess
import sys
from pathlib import Path
import mistune

REPO_ROOT = Path(__file__).resolve().parent.parent
REPORT_MD = REPO_ROOT / "docs" / "SentinelGraph_LA2_Final_Report.md"
SUBMISSION_DIR = REPO_ROOT / "submission"
OUTPUT_PDF = SUBMISSION_DIR / "SentinelGraph_LA2_Report.pdf"
FIGURES_DIR = REPO_ROOT / "artifacts" / "figures"

EDGE_PATH = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def get_browser_path() -> str:
    if os.path.exists(EDGE_PATH):
        return EDGE_PATH
    if os.path.exists(CHROME_PATH):
        return CHROME_PATH
    raise FileNotFoundError("Neither Microsoft Edge nor Google Chrome was found for PDF generation.")


def build_report_html() -> str:
    md_content = REPORT_MD.read_text(encoding="utf-8")

    # Render markdown to HTML
    html_body = mistune.html(md_content)

    # Embed figure images where figures are mentioned
    fig_map = {
        "fig1_graph_degree_distributions.png": FIGURES_DIR / "fig1_graph_degree_distributions.png",
        "fig2_blast_radius_vs_vulnerability.png": FIGURES_DIR / "fig2_blast_radius_vs_vulnerability.png",
        "fig3_model_comparison_metrics.png": FIGURES_DIR / "fig3_model_comparison_metrics.png",
        "fig4_precision_recall_curves.png": FIGURES_DIR / "fig4_precision_recall_curves.png",
        "fig5_confusion_matrices.png": FIGURES_DIR / "fig5_confusion_matrices.png",
        "fig6_scalability_runtime.png": FIGURES_DIR / "fig6_scalability_runtime.png",
    }

    # Inject visual figures into the HTML for Section 7
    for fname, fpath in fig_map.items():
        if fpath.exists():
            furl = fpath.as_uri()
            # Replace markdown list item reference with image block
            target_token = f"<code>{fname}</code>"
            replacement = (
                f"<code>{fname}</code><br/>"
                f"<div class='figure-container'>"
                f"<img src='{furl}' alt='{fname}' class='report-figure'/>"
                f"<p class='figure-caption'><strong>{fname}</strong> (300 DPI Publication Vector Render)</p>"
                f"</div>"
            )
            html_body = html_body.replace(target_token, replacement)

    # CSS styles for academic PDF
    css = """
    @page {
        size: A4;
        margin: 18mm 16mm 18mm 16mm;
        @bottom-right {
            content: "Page " counter(page);
            font-size: 8pt;
            color: #64748b;
        }
    }
    body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        font-size: 10pt;
        line-height: 1.55;
        color: #1e293b;
        background: #ffffff;
        margin: 0;
        padding: 0;
    }
    h1 {
        font-size: 19pt;
        font-weight: 800;
        color: #0f172a;
        text-align: center;
        margin-top: 10px;
        margin-bottom: 8px;
        line-height: 1.25;
    }
    h2 {
        font-size: 13pt;
        font-weight: 700;
        color: #1e3a5f;
        border-bottom: 1.5px solid #cbd5e1;
        padding-bottom: 4px;
        margin-top: 22px;
        margin-bottom: 10px;
        page-break-after: avoid;
    }
    h3 {
        font-size: 11pt;
        font-weight: 600;
        color: #334155;
        margin-top: 14px;
        margin-bottom: 6px;
        page-break-after: avoid;
    }
    p {
        margin-top: 0;
        margin-bottom: 8px;
        text-align: justify;
    }
    blockquote {
        border-left: 3.5px solid #3b82f6;
        background-color: #f0f7ff;
        margin: 10px 0;
        padding: 8px 14px;
        font-size: 9pt;
        color: #1e40af;
        border-radius: 0 4px 4px 0;
    }
    table {
        width: 100%;
        border-collapse: collapse;
        margin: 12px 0;
        font-size: 8pt;
        page-break-inside: avoid;
    }
    th {
        background-color: #1e3a5f;
        color: #ffffff;
        font-weight: 600;
        padding: 6px 7px;
        border: 1px solid #0f243e;
        text-align: left;
    }
    td {
        padding: 5px 7px;
        border: 1px solid #cbd5e1;
        vertical-align: middle;
    }
    tr:nth-child(even) {
        background-color: #f8fafc;
    }
    tr:hover {
        background-color: #f1f5f9;
    }
    code {
        font-family: "Consolas", "Courier New", monospace;
        font-size: 8.5pt;
        background-color: #f1f5f9;
        color: #0f172a;
        padding: 1px 4px;
        border-radius: 3px;
        border: 1px solid #e2e8f0;
    }
    pre {
        background-color: #0f172a;
        color: #f8fafc;
        padding: 10px 14px;
        border-radius: 5px;
        font-family: "Consolas", monospace;
        font-size: 8pt;
        line-height: 1.4;
        overflow-x: auto;
        page-break-inside: avoid;
    }
    pre code {
        background: transparent;
        color: #f8fafc;
        border: none;
        padding: 0;
    }
    .figure-container {
        text-align: center;
        margin: 14px auto;
        page-break-inside: avoid;
    }
    .report-figure {
        max-width: 95%;
        height: auto;
        border: 1px solid #cbd5e1;
        border-radius: 4px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }
    .figure-caption {
        font-size: 8pt;
        color: #64748b;
        margin-top: 4px;
        text-align: center;
        font-style: italic;
    }
    hr {
        border: none;
        border-top: 1px solid #e2e8f0;
        margin: 18px 0;
    }
    ul, ol {
        margin-top: 0;
        margin-bottom: 8px;
        padding-left: 20px;
    }
    li {
        margin-bottom: 3px;
    }
    """

    doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>SentinelGraph LA2 Academic Report</title>
    <style>{css}</style>
</head>
<body>
{html_body}
</body>
</html>"""
    return doc


def generate_pdf():
    browser = get_browser_path()
    print(f"Using browser for PDF compilation: {browser}")

    html_content = build_report_html()
    temp_html = SUBMISSION_DIR / "temp_report.html"
    temp_html.write_text(html_content, encoding="utf-8")

    cmd = [
        browser,
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--run-all-compositor-stages-before-draw",
        f"--print-to-pdf={OUTPUT_PDF.resolve()}",
        str(temp_html.resolve()),
    ]

    print(f"Generating PDF -> {OUTPUT_PDF}")
    res = subprocess.run(cmd, capture_output=True, text=True)

    if temp_html.exists():
        temp_html.unlink()

    if OUTPUT_PDF.exists() and OUTPUT_PDF.stat().st_size > 1000:
        print(f"[SUCCESS] Report PDF generated successfully: {OUTPUT_PDF} ({OUTPUT_PDF.stat().st_size:,} bytes)")
    else:
        print(f"[ERROR] PDF generation failed with code {res.returncode}: {res.stderr}")
        sys.exit(1)


if __name__ == "__main__":
    generate_pdf()
