# -*- coding: utf-8 -*-
"""合并两份 docx 生成「集合论与图论期末章节练习90题·题库」文档，
统一为操作系统样式（题干【X】+逐行选项 bullet+答案行+解析行），
并追加到 data/knowledge_docs.js 的「离散数学」数组末尾（与复习提纲并列 tab）。"""
import docx, re, json, io

BASE = "D:/app/Bandizip/temp/BNZ.6b334e5d10211c2f/"
QFILE = BASE + "集合论与图论期末章节练习90题（题目卷）.docx"
AFILE = BASE + "集合论与图论期末章节练习90题（答案与解析卷）.docx"
DOCFILE = "data/knowledge_docs.js"

def paras(fn):
    return [p.text.strip() for p in docx.Document(fn).paragraphs if p.text.strip()]

qp = paras(QFILE)
ap = paras(AFILE)

QNUM = re.compile(r"^([1-9]-\d{1,2})\u3000(.*)$")
ANUM = re.compile(r"^([1-9]-\d{1,2})\u3000【答案】(.*)$")
CHAP = re.compile(r"^第([1-9])章\u3000(.+)$")
OPTMARK = re.compile(r"(?:^|(?:\u3000{2,}| {2,}))([A-D])[．.、]")

# ---------- 解析答案卷 ----------
answers = {}
for t in ap:
    m = ANUM.match(t)
    if m:
        answers[m.group(1)] = {"ans": m.group(2).strip(), "kp": "", "ana": ""}
        cur = m.group(1)
        continue
    if t.startswith("【考点】") and cur:
        answers[cur]["kp"] = t[4:].strip()
    elif t.startswith("【解析】") and cur:
        answers[cur]["ana"] = t[4:].strip()
assert len(answers) == 90, "答案题数=" + str(len(answers))

# ---------- 解析题目卷 ----------
# 把选项行按 A．B．C．D．拆成 4 条
def split_opts(line):
    marks = list(OPTMARK.finditer(line))
    opts = []
    for k, m in enumerate(marks):
        end = marks[k + 1].start() if k + 1 < len(marks) else len(line)
        txt = line[m.end():end].strip()
        opts.append((m.group(1), txt))
    return opts

items = []          # 有序：{type:'chap'|'q', ...}
chapters = []
cur_chap = None
for t in qp:
    mc = CHAP.match(t)
    if mc:
        cur_chap = (mc.group(1), mc.group(2))
        chapters.append(cur_chap)
        items.append({"type": "chap", "no": mc.group(1), "name": mc.group(2)})
        continue
    mq = QNUM.match(t)
    if mq:
        num, stem = mq.group(1), mq.group(2).strip()
        items.append({"type": "q", "num": num, "stem": stem, "sub": [], "opts": []})
        continue
    # 选项行（A．...）归入上一题
    if OPTMARK.match(t) and items and items[-1]["type"] == "q":
        items[-1]["opts"] = split_opts(t)
        continue
    # 子项行（（1）...）归入上一题
    if re.match(r"^（\d+）|^（[一二三四]）", t) and items and items[-1]["type"] == "q":
        items[-1]["sub"].append(t)
        continue

qitems = [it for it in items if it["type"] == "q"]
assert len(qitems) == 90, "题目数=" + str(len(qitems))
assert all(len(it["opts"]) == 4 for it in qitems if it["opts"]), "存在选项数不为4的单选题"

# ---------- 生成统一格式文档内容 ----------
lines = [
    "# 集合论与图论期末章节练习90题·题库",
    "",
    "依据《集合论与图论期末复习提纲 26-27-1》编写 · 第1—9章 · 每章10题（6单选+2填空+2综合）· 共90题",
    "题号采用连续编号 1～90，章节标题标注对应原卷题号，便于与原卷对照。",
    "",
]
seq = 0
chap_range = {}
for it in qitems:
    ch = it["num"].split("-")[0]
    chap_range.setdefault(ch, []).append(it["num"])

# 在章节标题里补原卷题号范围
for idx, it in enumerate(items):
    if it["type"] == "chap":
        ch = it["no"]
        r = chap_range.get(ch, [])
        rng = r[0] + "～" + r[-1] if r else ""
        lines.append("## 第" + ch + "章 " + it["name"] + "（原卷 " + rng + "）")
        lines.append("")
        continue
    seq += 1
    num, stem, opts, sub = it["num"], it["stem"], it["opts"], it["sub"]
    ans = answers[num]
    letter = ans["ans"].strip()
    is_single = len(opts) == 4 and re.fullmatch(r"[A-D]", letter)
    if is_single:
        # 把题干末尾的（　）替换为【X】答案徽章
        stem2 = re.sub(r"（[\u3000\s]*）", "【" + letter + "】", stem, count=1)
        if "【" + letter + "】" not in stem2:
            stem2 = stem + "【" + letter + "】"
        lines.append(str(seq) + "、" + stem2)
        lines.append("")
        for L, txt in opts:
            lines.append("- " + L + "、" + txt)
        lines.append("")
    else:
        lines.append(str(seq) + "、" + stem)
        for s in sub:
            lines.append(s)
        lines.append("答案：" + ans["ans"])
        lines.append("")
    if ans["kp"]:
        lines.append("考点：" + ans["kp"])
    if ans["ana"]:
        lines.append("解析：" + ans["ana"])
    lines.append("")

content = "\n".join(lines)
single_cnt = sum(1 for it in qitems if len(it["opts"]) == 4 and re.fullmatch(r"[A-D]", answers[it["num"]]["ans"].strip()))
print("生成完成：总题数=%d，单选=%d，填空/综合=%d，章节=%d，行数=%d" % (len(qitems), single_cnt, len(qitems) - single_cnt, len(chapters), len(lines)))
print("【X】徽章=%d，答案行=%d，解析行=%d，考点行=%d" % (
    content.count("【"), content.count("答案："), content.count("解析："), content.count("考点：")))
print("=== 前 28 行预览 ===")
for l in lines[:28]:
    print(" ", l[:110])

# ---------- 追加到 knowledge_docs.js 的「离散数学」数组末尾 ----------
src = io.open(DOCFILE, "r", encoding="utf-8").read()
eol = "\r\n" if "\r\n" in src else "\n"
anchor = '"title": "集合论与图论期末复习提纲"'
a = src.find(anchor)
assert a >= 0, "未找到离散数学复习提纲文档"
# 找该文档对象结束的「  }\r\n ],」（离散数学数组结束）
end_marker = "  }" + eol + " ],"
e = src.find(end_marker, a)
assert e >= 0, "未找到离散数学数组结束"
insert_pos = e + len("  }")  # 在复习提纲对象 } 之后

new_doc_obj = "," + eol + "  {" + eol + \
    '   "title": ' + json.dumps("集合论与图论期末章节练习90题·题库（90 题）", ensure_ascii=False) + "," + eol + \
    '   "type": "md",' + eol + \
    '   "content": ' + json.dumps(content, ensure_ascii=False) + eol + \
    "  }"
new_src = src[:insert_pos] + new_doc_obj + src[insert_pos:]
io.open(DOCFILE, "w", encoding="utf-8", newline="").write(new_src)
print("\n已追加到 data/knowledge_docs.js 的「离散数学」数组（成为第2篇文档，与复习提纲并列 tab）")
