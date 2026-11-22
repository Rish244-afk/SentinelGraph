from pathlib import Path
import re

p = Path(r"E:\SentinelGraph\scripts\generate_member3_report_pdf.py")
content = p.read_text(encoding="utf-8")

# Replace broken regexes
broken_code = """    md_text = re.sub(r"```[\\s\\S]*?```", repl_code, md_text)
    md_text = re.sub(r"`[^`
]+`", repl_code, md_text)

    math_placeholders = {}

    def repl_display(m):
        nonlocal counter
        key = f"XXDISPLAYMATH{counter}XX"
        counter += 1
        math_placeholders[key] = m.group(0)
        return f"

{key}

"

    md_text = re.sub(r"\\$\\$[\\s\\S]*?\\$\\$", repl_display, md_text)

    def repl_inline(m):
        nonlocal counter
        key = f"XXINLINEMATH{counter}XX"
        counter += 1
        math_placeholders[key] = m.group(0)
        return key

    md_text = re.sub(r"(?<!\\)\\$(?!\\$)([^\\$
]+?)(?<!\\)\\$", repl_inline, md_text)"""

correct_code = '''    md_text = re.sub(r"```[\\s\\S]*?```", repl_code, md_text)
    md_text = re.sub(r"`[^`\\n]+`", repl_code, md_text)

    # 2. Extract $$ ... $$ display math
    math_placeholders = {}

    def repl_display(m):
        nonlocal counter
        key = f"XXDISPLAYMATH{counter}XX"
        counter += 1
        math_placeholders[key] = m.group(0)
        return f"\\n\\n{key}\\n\\n"

    md_text = re.sub(r"\\$\\$[\\s\\S]*?\\$\\$", repl_display, md_text)

    # 3. Extract $ ... $ inline math
    def repl_inline(m):
        nonlocal counter
        key = f"XXINLINEMATH{counter}XX"
        counter += 1
        math_placeholders[key] = m.group(0)
        return key

    md_text = re.sub(r"(?<!\\\\)\\$(?!\\$)([^\\$\\n]+?)(?<!\\\\)\\$", repl_inline, md_text)'''

if broken_code in content:
    content = content.replace(broken_code, correct_code)
    p.write_text(content, encoding="utf-8")
    print("Exact replacement succeeded!")
else:
    # Try regex search and replace
    pattern = r'def protect_and_render_markdown\(md_text: str\) -> str:.*?return html'
    replacement = '''def protect_and_render_markdown(md_text: str) -> str:
    counter = 0
    code_blocks = {}

    def repl_code(m):
        nonlocal counter
        key = f"XXCODEBLOCK{counter}XX"
        counter += 1
        code_blocks[key] = m.group(0)
        return key

    md_text = re.sub(r"```[\\s\\S]*?```", repl_code, md_text)
    md_text = re.sub(r"`[^`\\n]+`", repl_code, md_text)

    math_placeholders = {}

    def repl_display(m):
        nonlocal counter
        key = f"XXDISPLAYMATH{counter}XX"
        counter += 1
        math_placeholders[key] = m.group(0)
        return f"\\n\\n{key}\\n\\n"

    md_text = re.sub(r"\\$\\$[\\s\\S]*?\\$\\$", repl_display, md_text)

    def repl_inline(m):
        nonlocal counter
        key = f"XXINLINEMATH{counter}XX"
        counter += 1
        math_placeholders[key] = m.group(0)
        return key

    md_text = re.sub(r"(?<!\\\\)\\$(?!\\$)([^\\$\\n]+?)(?<!\\\\)\\$", repl_inline, md_text)

    for k, v in code_blocks.items():
        md_text = md_text.replace(k, v)

    html = mistune.html(md_text)

    for k, v in math_placeholders.items():
        if k.startswith("XXDISPLAYMATH"):
            html = html.replace(f"<p>{k}</p>", f'<div class="math-display">{v}</div>')
            html = html.replace(k, f'<div class="math-display">{v}</div>')
        else:
            html = html.replace(k, v)

    return html'''
    content = re.sub(pattern, replacement, content, flags=re.DOTALL)
    p.write_text(content, encoding="utf-8")
    print("Regex replacement succeeded!")
