# -*- coding: utf-8 -*-
"""解析《数据结构与算法_考纲基础题110题》两份 docx，生成 110 题 QUESTIONS 数据。
输出：ds110_questions.json（供 Node 写入 question_bank.js）
"""
import docx, re, json

BASE = "D:/app/Bandizip/temp/BNZ.6b335c79105837f9/"
QFILE = BASE + "数据结构与算法_考纲基础题110题_题目卷.docx"
AFILE = BASE + "数据结构与算法_考纲基础题110题_答案解析卷.docx"
NUM = r"(\d{1,2}-\d{1,2})"
OPT = re.compile(r"^([A-D])[．.、]\s*(.*)$")
MARKS = "①②③④"

# 按考点关键词细分到数据结构 19 个叶子知识点
def map_kp(num, focus):
    f = focus
    ch = num.split("-")[0]
    if "哈夫曼" in f or "Huffman" in f or "WPL" in f or "前缀编码" in f:
        return "DS·哈夫曼树与带权路径长度"
    if "Kruskal" in f or "Prim" in f or "最小生成树" in f:
        return "DS·最小生成树"
    if "Dijkstra" in f or "最短路径" in f:
        return "DS·最短路径"
    if "邻接矩阵" in f or "邻接表" in f:
        return "DS·图的邻接矩阵"
    if "拓扑排序" in f or "AOV" in f or "DAG" in f or "有向无回路" in f:
        return "DS·图的基本概念与连通性"
    if ch == "9":
        return "DS·图的基本概念与连通性"
    if ch == "11":
        return "DS·图的基本概念与连通性"
    if ch == "12":
        return "DS·算法与时间复杂度"
    if ch == "3":  # 散列表
        return "DS·AVL树与查找"
    if ch == "6":  # 检索树
        return "DS·AVL树与查找"
    if ch == "0":
        return "DS·算法与时间复杂度" if any(k in f for k in ("算法", "复杂度", "while")) else (
            "DS·逻辑结构与存储结构" if any(k in f for k in ("逻辑结构", "存储结构")) else "DS·数据结构基本概念")
    if ch == "1":
        if "顺序表" in f or "随机存取" in f:
            return "DS·顺序表"
        if any(k in f for k in ("链表", "头结点", "双链表", "头插法")):
            return "DS·链表（单链·双链·循环）"
        return "DS·线性表的定义与性质"
    if ch == "2":
        if any(k in f for k in ("队列", "队空", "队满", "队长")):
            return "DS·队列与循环队列"
        if "应用" in f:
            return "DS·栈的应用（表达式求值）"
        return "DS·栈与出栈序列"
    if ch == "5":
        if any(k in f for k in ("遍历", "先序", "中序", "后序")):
            return "DS·二叉树遍历"
        if "树转换" in f:
            return "DS·树形结构基本概念"
        return "DS·二叉树性质"
    return "DS·数据结构基本概念"

def parse_q():
    d = docx.Document(QFILE)
    paras = [p.text.strip() for p in d.paragraphs if p.text.strip()]
    blocks = []
    cur = None
    for t in paras:
        m = re.match(r"^" + NUM + r"[．.、]", t)
        if m:
            cur = {"num": m.group(1), "stem": t[len(m.group(0)):].strip(), "lines": []}
            blocks.append(cur)
        elif re.match(r"^第\d+章|^[一二]、", t):
            cur = None
        elif cur is not None:
            cur["lines"].append(t)
    return blocks

def parse_a():
    d = docx.Document(AFILE)
    paras = [p.text.strip() for p in d.paragraphs if p.text.strip()]
    ans = {}
    cur = None
    for t in paras:
        m = re.match(r"^" + NUM + r"（([^）]+)）．", t)
        if m:
            cur = {"num": m.group(1), "type": m.group(2), "lines": []}
            ans[cur["num"]] = cur
        elif re.match(r"^第\d+章", t):
            cur = None
        elif cur is not None:
            cur["lines"].append(t)
    return ans

def main():
    qb = parse_q()
    ab = parse_a()
    assert len(qb) == 110, "题目卷题数=" + str(len(qb))
    assert len(ab) == 110, "答案卷题数=" + str(len(ab))
    assert [b["num"] for b in qb] == list(ab.keys()), "题号顺序不一致"

    out = []
    stat = {}
    for idx, b in enumerate(qb, 1):
        num = b["num"]
        info = ab[num]
        focus = next((l.replace("【考点】", "", 1).strip() for l in info["lines"] if l.startswith("【考点】")), "")
        analysis = next((l.replace("【解析】", "", 1).strip() for l in info["lines"] if l.startswith("【解析】")), "")
        ans_line = next((l.replace("【答案】", "", 1).strip() for l in info["lines"] if l.startswith("【答案】")), "")
        opts = [(OPT.match(l).group(1), OPT.match(l).group(2).strip())
                for l in b["lines"] if OPT.match(l)]
        code_lines = [l for l in b["lines"] if not OPT.match(l)]

        q = {"id": "ds110-%03d" % idx, "kp": map_kp(num, focus), "tag": "考纲基础题110题"}
        if opts:
            assert len(opts) == 4 and [o[0] for o in opts] == list("ABCD"), (num, opts)
            m = re.match(r"^([A-D])[．.、]", ans_line)
            assert m, (num, ans_line)
            q["type"] = "single"
            q["stem"] = b["stem"] + ("\n" + "\n".join(code_lines) if code_lines else "")
            q["options"] = [o[1] for o in opts]
            q["answer"] = [ord(m.group(1)) - 65]
            q["analysis"] = analysis
            q["difficulty"] = 1 if idx % 3 else 2
        else:
            # 代码填空题：答案行以 ① 开头，后续行 ② ③ ④
            ans_lines = [ans_line]
            ai = info["lines"].index(next(l for l in info["lines"] if l.startswith("【答案】"))) + 1
            while ai < len(info["lines"]) and re.match(r"^[" + MARKS + r"]", info["lines"][ai]):
                ans_lines.append(info["lines"][ai])
                ai += 1
            blanks = []
            for al in ans_lines:
                bm = re.match(r"^[" + MARKS + r"]\s*(.*)$", al)
                if bm and bm.group(1).strip():
                    blanks.append(bm.group(1).strip())
            assert 2 <= len(blanks) <= 4, (num, blanks)
            q["type"] = "blank"
            q["stem"] = b["stem"] + ("\n" + "\n".join(code_lines) if code_lines else "")
            q["options"] = None
            q["answer"] = blanks
            q["analysis"] = analysis
            q["difficulty"] = 3
        out.append(q)
        stat[q["type"]] = stat.get(q["type"], 0) + 1

    with open("ds110_questions.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print("生成", len(out), "题，题型分布:", stat)
    kpstat = {}
    for q in out:
        kpstat[q["kp"]] = kpstat.get(q["kp"], 0) + 1
    print("知识点分布(", len(kpstat), "个叶子):", json.dumps(kpstat, ensure_ascii=False))
    print("=== 样例 ===")
    for t in ("single", "blank"):
        ex = next(q for q in out if q["type"] == t)
        print("[" + t + "]", json.dumps(ex, ensure_ascii=False)[:350])

if __name__ == "__main__":
    main()
