"""docs/16-gizlilik.md içindeki alıntı bloğundan privacy.html üretir (metin birebir)."""
import html
import re
import sys

src, template_out = sys.argv[1], sys.argv[2]
lines = [l.rstrip("\n") for l in open(src, encoding="utf-8")]
quote = [l[2:] if l.startswith("> ") else "" for l in lines if l.startswith(">")]

EMAIL = "talkty.destek@gmail.com"


def inline(text: str) -> str:
    t = html.escape(text, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = t.replace(EMAIL, f'<a href="mailto:{EMAIL}">{EMAIL}</a>')
    return t


title_line = quote[0]
m = re.match(r"\*\*(.+?)\*\* · Son güncelleme: (.+?) · İletişim: (.+)", title_line)
title, updated = m.group(1), m.group(2)

out = []
para: list[str] = []
items: list[str] = []


def flush():
    global para, items
    if para:
        out.append("<p>" + "<br>".join(inline(p) for p in para) + "</p>")
        para = []
    if items:
        out.append("<ul>\n" + "\n".join(f"  <li>{inline(i)}</li>" for i in items) + "\n</ul>")
        items = []


for raw in quote[1:]:
    if not raw.strip():
        flush()
        continue
    h = re.match(r"\*\*((?:\d+\. )?[^*]+?)\.?\*\*\s*(.*)", raw)
    if h:
        flush()
        out.append(f"<h2>{html.escape(h.group(1))}</h2>")
        rest = h.group(2)
        if rest.startswith("• "):
            items.append(rest[2:])
        elif rest:
            para.append(rest)
        continue
    if raw.startswith("• "):
        if para:
            flush()
        items.append(raw[2:])
        continue
    if items:
        flush()
    para.append(raw)
flush()

body = "\n    ".join("\n    ".join(block.split("\n")) for block in out)
page = open(template_out, encoding="utf-8").read()
page = page.replace("{{TITLE}}", html.escape(title)).replace("{{UPDATED}}", html.escape(updated)).replace("{{BODY}}", body)
sys.stdout.write(page)
