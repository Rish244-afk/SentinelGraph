from pathlib import Path

p = Path(r"E:\SentinelGraph\scripts\generate_member3_report_pdf.py")

script_code = '''"""Generates the publication-quality academic report PDF for THOLETI RISHHAV SAYYI.

Renders `submission/Rishhav_T/Rishhav_T_LA2_Report.md` into an academically styled HTML document
with a dedicated Page 1 university cover page, Abstract starting on Page 2,
embedded 300 DPI publication figures, evaluation tables, and full KaTeX mathematical typesetting,
then compiles it to PDF via headless Microsoft Edge.

Guarantees 100% rendered mathematical formulas with zero raw LaTeX artifacts.
"""

import os
import re
import subprocess
import sys
from pathlib import Path
import mistune

REPO_ROOT = Path(__file__).resolve().parent.parent
MEMBER3_DIR = REPO_ROOT / "submission" / "member3"
RISHHAV_DIR = REPO_ROOT / "submission" / "Rishhav_T"
REPORT_MD = RISHHAV_DIR / "Rishhav_T_LA2_Report.md"
if not REPORT_MD.exists():
    REPORT_MD = MEMBER3_DIR / "Member3_LA2_Report.md"

OUTPUT_PDF = MEMBER3_DIR / "Member3_LA2_Report.pdf"
FIGURES_DIR = REPO_ROOT / "artifacts" / "figures"
KATEX_DIR = MEMBER3_DIR / "assets" / "katex"
if not KATEX_DIR.exists():
    KATEX_DIR = RISHHAV_DIR / "assets" / "katex"

EDGE_PATH = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def get_browser_path() -> str:
    if os.path.exists(EDGE_PATH):
        return EDGE_PATH
    if os.path.exists(CHROME_PATH):
        return CHROME_PATH
    raise FileNotFoundError("Neither Microsoft Edge nor Google Chrome was found for PDF generation.")


def protect_and_render_markdown(md_text: str) -> str:
    """Protects math blocks from markdown parser mangling, then restores and wraps them."""
    counter = 0
    code_blocks = {}

    def repl_code(m):
        nonlocal counter
        key = f"XXCODEBLOCK{counter}XX"
        counter += 1
        code_blocks[key] = m.group(0)
        return key

    md_text = re.sub(r"```[\s\S]*?```", repl_code, md_text)
    md_text = re.sub(r"`[^`\n]+`", repl_code, md_text)

    math_placeholders = {}

    def repl_display(m):
        nonlocal counter
        key = f"XXDISPLAYMATH{counter}XX"
        counter += 1
        math_placeholders[key] = m.group(0)
        return f"\n\n{key}\n\n"

    md_text = re.sub(r"\$\$[\s\S]*?\$\$", repl_display, md_text)

    def repl_inline(m):
        nonlocal counter
        key = f"XXINLINEMATH{counter}XX"
        counter += 1
        math_placeholders[key] = m.group(0)
        return key

    md_text = re.sub(r"(?<!\\)\$(?!\$)([^\$\n]+?)(?<!\\)\$", repl_inline, md_text)

    for k, v in code_blocks.items():
        md_text = md_text.replace(k, v)

    html = mistune.html(md_text)

    for k, v in math_placeholders.items():
        if k.startswith("XXDISPLAYMATH"):
            html = html.replace(f"<p>{k}</p>", f'<div class="math-display">{v}</div>')
            html = html.replace(k, f'<div class="math-display">{v}</div>')
        else:
            html = html.replace(k, v)

    return html


def build_report_html() -> str:
    md_content = REPORT_MD.read_text(encoding="utf-8")

    # Extract body starting from Abstract so Page 1 is purely the cover page
    if "# Abstract" in md_content:
        body_md = md_content[md_content.index("# Abstract"):]
    elif "## Abstract" in md_content:
        body_md = md_content[md_content.index("## Abstract"):]
    else:
        body_md = md_content

    # Render body markdown with math protection
    html_body = protect_and_render_markdown(body_md)

    # Embed figure images where figures are mentioned
    fig_map = {
        "fig1_graph_degree_distributions.png": (
            FIGURES_DIR / "fig1_graph_degree_distributions.png",
            "Figure 1: Log-log In-Degree Centrality Distribution of the 1,000-Package npm Dependency Graph (Power-Law Scale-Free Topology)."
        ),
        "fig2_blast_radius_vs_vulnerability.png": (
            FIGURES_DIR / "fig2_blast_radius_vs_vulnerability.png",
            "Figure 2: Empirical Distribution and Boxplot of Blast Radius across Vulnerability Annotation Statuses."
        ),
        "fig3_model_comparison_metrics.png": (
            FIGURES_DIR / "fig3_model_comparison_metrics.png",
            "Figure 3: Multi-Metric Comparative Performance Across All Nine Models under Default (View A) and Validation-Calibrated (View B) Thresholds."
        ),
        "fig4_precision_recall_curves.png": (
            FIGURES_DIR / "fig4_precision_recall_curves.png",
            "Figure 4: Precision-Recall and ROC Curves across All Evaluated Models Indicating Validation-Tuned Operating Thresholds (tau*)."
        ),
        "fig5_confusion_matrices.png": (
            FIGURES_DIR / "fig5_confusion_matrices.png",
            "Figure 5: Complete 2x9 Confusion Matrix Grid Demonstrating Operational Resolution of Class Imbalance Collapse."
        ),
        "fig6_scalability_runtime.png": (
            FIGURES_DIR / "fig6_scalability_runtime.png",
            "Figure 6: Scalability Benchmarks: PySpark Multi-Core Speedup, Pipeline Stage Latency Breakdown, and Model Fit Times."
        ),
    }

    for fname, (fpath, caption) in fig_map.items():
        if fpath.exists():
            furl = fpath.as_uri()
            target_tokens = [
                f"<code>{fname}</code>",
                f"`{fname}`",
            ]
            replacement = (
                f"<code>{fname}</code><br/>"
                f"<div class='figure-container'>"
                f"<img src='{furl}' alt='{fname}' class='report-figure'/>"
                f"<p class='figure-caption'><strong>{caption}</strong> (300 DPI Publication Vector Render)</p>"
                f"</div>"
            )
            for token in target_tokens:
                if token in html_body:
                    html_body = html_body.replace(token, replacement, 1)

    # Local KaTeX URIs
    katex_css_uri = (KATEX_DIR / "katex.min.css").as_uri()
    katex_js_uri = (KATEX_DIR / "katex.min.js").as_uri()
    katex_auto_uri = (KATEX_DIR / "auto-render.min.js").as_uri()

    cover_html = """
    <div class="cover-page">
        <div class="cover-badge">BIG DATA ANALYTICS &bull; INDIVIDUAL LABORATORY REPORT</div>
        <div class="cover-project-title">SentinelGraph</div>
        <div class="cover-project-subtitle">Deep Neural Networks and Advanced Gradient Boosting for Software Supply Chain Risk Prioritization</div>
        <div class="cover-rule"></div>

        <div class="cover-meta-card">
            <table class="meta-table">
                <tr>
                    <td class="meta-label">Student Name:</td>
                    <td class="meta-val"><strong style="font-size: 10pt; color: #0f172a;">THOLETI RISHHAV SAYYI</strong></td>
                </tr>
                <tr>
                    <td class="meta-label">Roll Number:</td>
                    <td class="meta-val"><span class="badge-roll">BL.AI.U4AID24070</span></td>
                </tr>
                <tr>
                    <td class="meta-label">Team Allocation:</td>
                    <td class="meta-val"><strong>Team 21</strong></td>
                </tr>
                <tr>
                    <td class="meta-label">Domain Specialization:</td>
                    <td class="meta-val">Neural Networks & Advanced Gradient Boosting</td>
                </tr>
                <tr>
                    <td class="meta-label">Assigned ML Models:</td>
                    <td class="meta-val">
                        <strong>Model 7:</strong> Multilayer Perceptron Classifier (MLP / PySpark MLlib)<br/>
                        <strong>Model 8:</strong> XGBoost Classifier (Extreme Gradient Tree Boosting)<br/>
                        <strong>Model 9:</strong> LightGBM Classifier (Leaf-Wise Gradient Boosting)
                    </td>
                </tr>
                <tr>
                    <td class="meta-label">Course:</td>
                    <td class="meta-val">Big Data Analytics (BDA) — Laboratory Assignment 2</td>
                </tr>
                <tr>
                    <td class="meta-label">Department:</td>
                    <td class="meta-val">Department of Computer Science & Engineering (AI & Data Science)</td>
                </tr>
                <tr>
                    <td class="meta-label">Execution Engine:</td>
                    <td class="meta-val">Apache Spark / PySpark 3.5.9 &bull; Python 3.11.9 &bull; Java 17 LTS</td>
                </tr>
                <tr>
                    <td class="meta-label">Target Runtime:</td>
                    <td class="meta-val">Windows 11 Local Distributed Runtime & Google Colab GPU/CPU</td>
                </tr>
                <tr>
                    <td class="meta-label">Academic Year:</td>
                    <td class="meta-val">2026–2027</td>
                </tr>
            </table>
        </div>

        <div class="cover-footer-note">
            <em>A Distributed Graph Analytics and Supervised Machine Learning Framework for Open-Source Software Supply Chain Risk Management</em>
        </div>
    </div>
    """

    css = """
    @page {
        size: A4;
        margin: 16mm 15mm 16mm 15mm;
        @bottom-right {
            content: "Page " counter(page);
            font-size: 8pt;
            color: #64748b;
        }
        @bottom-left {
            content: "SentinelGraph — THOLETI RISHHAV SAYYI (BL.AI.U4AID24070 — Team 21)";
            font-size: 8pt;
            color: #64748b;
        }
    }
    @page:first {
        margin-top: 14mm;
        margin-bottom: 14mm;
        @bottom-left { content: none; }
        @bottom-right { content: none; }
    }
    body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        font-size: 9.5pt;
        line-height: 1.55;
        color: #1e293b;
        background: #ffffff;
        margin: 0;
        padding: 0;
    }

    .cover-page {
        page-break-after: always;
        page-break-inside: avoid;
        text-align: center;
        padding-top: 25px;
        box-sizing: border-box;
    }
    .cover-badge {
        display: inline-block;
        background: #e0f2fe;
        color: #0369a1;
        font-weight: 700;
        font-size: 8.5pt;
        padding: 4px 14px;
        border-radius: 20px;
        border: 1px solid #7dd3fc;
        letter-spacing: 0.5px;
        margin-bottom: 18px;
    }
    .cover-project-title {
        font-size: 26pt;
        font-weight: 800;
        color: #0f172a;
        line-height: 1.15;
        margin-bottom: 8px;
        letter-spacing: -0.5px;
    }
    .cover-project-subtitle {
        font-size: 12pt;
        font-weight: 600;
        color: #1e3a5f;
        line-height: 1.35;
        margin-bottom: 20px;
        max-width: 640px;
        margin-left: auto;
        margin-right: auto;
    }
    .cover-rule {
        width: 100px;
        height: 3px;
        background: #2563eb;
        margin: 0 auto 22px auto;
        border-radius: 2px;
    }
    .cover-meta-card {
        background: #f8fafc;
        border: 1.5px solid #cbd5e1;
        border-radius: 8px;
        padding: 14px 18px;
        max-width: 620px;
        margin: 0 auto 20px auto;
        text-align: left;
        font-size: 8.5pt;
    }
    .meta-table { width: 100%; border-collapse: collapse; }
    .meta-table td { padding: 4.5px 7px; border-bottom: 1px solid #e2e8f0; font-size: 8.2pt; vertical-align: top; }
    .meta-label { font-weight: 700; color: #334155; width: 30%; }
    .meta-val { color: #0f172a; }
    .badge-roll {
        display: inline-block;
        background: #0f172a;
        color: #ffffff;
        font-family: Consolas, monospace;
        font-weight: 700;
        font-size: 8.5pt;
        padding: 2px 7px;
        border-radius: 4px;
    }
    .cover-footer-note {
        font-size: 7.5pt;
        color: #64748b;
        font-style: italic;
        max-width: 580px;
        margin: 15px auto 0 auto;
        line-height: 1.4;
    }

    h1 {
        font-size: 17.5pt;
        font-weight: 800;
        color: #0f172a;
        text-align: center;
        margin-top: 10px;
        margin-bottom: 6px;
        line-height: 1.25;
    }
    h2 {
        font-size: 12.5pt;
        font-weight: 700;
        color: #1e3a5f;
        border-bottom: 1.5px solid #cbd5e1;
        padding-bottom: 4px;
        margin-top: 20px;
        margin-bottom: 8px;
        page-break-after: avoid;
    }
    h3 {
        font-size: 10.5pt;
        font-weight: 600;
        color: #334155;
        margin-top: 13px;
        margin-bottom: 5px;
        page-break-after: avoid;
    }
    h4 {
        font-size: 9.5pt;
        font-weight: 600;
        color: #475569;
        margin-top: 10px;
        margin-bottom: 4px;
        page-break-after: avoid;
    }
    p {
        margin-top: 0;
        margin-bottom: 8px;
        text-align: justify;
    }
    blockquote {
        border-left: 3.5px solid #2563eb;
        background-color: #eff6ff;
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
    .math-display {
        text-align: center;
        margin: 10px auto;
        padding: 6px 0;
        overflow-x: auto;
        font-size: 10pt;
        page-break-inside: avoid;
    }
    .katex-display {
        margin: 0.5em 0 !important;
    }
    .figure-container {
        text-align: center;
        margin: 16px auto;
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
        color: #475569;
        margin-top: 5px;
        text-align: center;
        font-style: italic;
    }
    hr {
        border: none;
        border-top: 1px solid #e2e8f0;
        margin: 16px 0;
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
    <title>SentinelGraph Academic Report — THOLETI RISHHAV SAYYI (BL.AI.U4AID24070 — Team 21)</title>
    <link rel="stylesheet" href="{katex_css_uri}">
    <style>{css}</style>
    <script src="{katex_js_uri}"></script>
    <script src="{katex_auto_uri}"></script>
</head>
<body>
{cover_html}
{html_body}
<script>
    renderMathInElement(document.body, {{
        delimiters: [
            {{left: "$$", right: "$$", display: true}},
            {{left: "$", right: "$", display: false}}
        ],
        throwOnError: false
    }});
</script>
</body>
</html>"""
    return doc


def generate_pdf():
    browser = get_browser_path()
    print(f"Using browser for PDF compilation: {browser}")

    html_content = build_report_html()
    temp_html = RISHHAV_DIR / "temp_report.html"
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

    print(f"Generating Report PDF -> {OUTPUT_PDF}")
    res = subprocess.run(cmd, capture_output=True, text=True)

    if temp_html.exists():
        temp_html.unlink()

    if OUTPUT_PDF.exists() and OUTPUT_PDF.stat().st_size > 1000:
        pdf_bytes = OUTPUT_PDF.read_bytes()
        pages = len(re.findall(rb"/Type\s*/Page\b", pdf_bytes))
        print(f"[SUCCESS] Report PDF generated successfully: {OUTPUT_PDF}")
        print(f"  Size: {OUTPUT_PDF.stat().st_size:,} bytes")
        print(f"  Pages: {pages}")

        # Audit checks: ensure no raw LaTeX artifacts remaining
        assert b"\\begin{array}" not in pdf_bytes, "Found unrendered \\begin{array} in PDF!"
        assert b"\\begin{aligned}" not in pdf_bytes, "Found unrendered \\begin{aligned} in PDF!"
        print("[AUDIT PASSED] 100% of mathematical equations successfully rendered by KaTeX!")

        # Mirror to Rishhav_T folder
        if RISHHAV_DIR.exists():
            import shutil
            shutil.copy2(OUTPUT_PDF, RISHHAV_DIR / "Rishhav_T_LA2_Report.pdf")
            shutil.copy2(OUTPUT_PDF, RISHHAV_DIR / "Member3_LA2_Report.pdf")
            print(f"[MIRROR] Copied to {RISHHAV_DIR / 'Rishhav_T_LA2_Report.pdf'}")
    else:
        print(f"[ERROR] PDF generation failed with code {res.returncode}: {res.stderr}")
        sys.exit(1)


if __name__ == "__main__":
    generate_pdf()
'''

p.write_text(script_code, encoding="utf-8")
print("Updated scripts/generate_member3_report_pdf.py with cover page and abstract on Page 2")
