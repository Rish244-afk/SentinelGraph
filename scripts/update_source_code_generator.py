from pathlib import Path

p = Path(r"E:\SentinelGraph\scripts\generate_member3_source_code_pdf.py")
content = p.read_text(encoding="utf-8")

# Update title
content = content.replace(
    "<title>SentinelGraph \ufffd Rishhav T (Team 21) Complete Source Code</title>",
    "<title>SentinelGraph — THOLETI RISHHAV SAYYI (BL.AI.U4AID24070 — Team 21) Complete Source Code</title>"
).replace(
    "<title>SentinelGraph — Rishhav T (Team 21) Complete Source Code</title>",
    "<title>SentinelGraph — THOLETI RISHHAV SAYYI (BL.AI.U4AID24070 — Team 21) Complete Source Code</title>"
)

# Update subtitle
content = content.replace(
    '<div class="cover-subtitle">Individual PySpark Source Code Package \ufffd Rishhav T (Team 21)</div>',
    '<div class="cover-subtitle">Individual PySpark Source Code Package — THOLETI RISHHAV SAYYI (BL.AI.U4AID24070 — Team 21)</div>'
).replace(
    '<div class="cover-subtitle">Individual PySpark Source Code Package — Rishhav T (Team 21)</div>',
    '<div class="cover-subtitle">Individual PySpark Source Code Package — THOLETI RISHHAV SAYYI (BL.AI.U4AID24070 — Team 21)</div>'
)

# Update student details in table
old_row = '<tr><td>Student / Member</td><td><strong>Rishhav T \ufffd Team 21</strong> (Neural Network & Gradient Boosting Specialist)</td></tr>'
old_row_alt = '<tr><td>Student / Member</td><td><strong>Rishhav T — Team 21</strong> (Neural Network & Gradient Boosting Specialist)</td></tr>'
new_rows = """<tr><td>Course</td><td>Big Data Analytics (BDA) — Laboratory Assignment 2</td></tr>
            <tr><td>Student Name</td><td><strong style="font-size: 10pt; color: #0f172a;">THOLETI RISHHAV SAYYI</strong></td></tr>
            <tr><td>Roll Number</td><td><strong style="font-family: Consolas, monospace; background: #0f172a; color: #fff; padding: 2px 7px; border-radius: 4px;">BL.AI.U4AID24070</strong></td></tr>
            <tr><td>Team Allocation</td><td><strong>Team 21</strong> (Neural Networks & Advanced Gradient Boosting Specialist)</td></tr>"""

if old_row in content:
    content = content.replace('<tr><td>Course</td><td>Big Data Analytics (BDA) — Laboratory Assignment 2</td></tr>\n            ' + old_row, new_rows)
elif old_row_alt in content:
    content = content.replace('<tr><td>Course</td><td>Big Data Analytics (BDA) — Laboratory Assignment 2</td></tr>\n            ' + old_row_alt, new_rows)

# Update footer
content = content.replace(
    'content: "SentinelGraph \ufffd Rishhav T (Team 21) Source Code Package";',
    'content: "SentinelGraph — THOLETI RISHHAV SAYYI (BL.AI.U4AID24070 — Team 21) Source Code";'
).replace(
    'content: "SentinelGraph — Rishhav T (Team 21) Source Code Package";',
    'content: "SentinelGraph — THOLETI RISHHAV SAYYI (BL.AI.U4AID24070 — Team 21) Source Code";'
)

p.write_text(content, encoding="utf-8")
print("generate_member3_source_code_pdf.py updated successfully!")
