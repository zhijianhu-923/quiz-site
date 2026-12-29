# -*- coding: utf-8 -*-
"""解析 Java第1-10章及B卷剩余考点 两份 docx，生成 98 题 QUESTIONS 数据。
输出：java110_questions.json（供 Node 写入 question_bank.js）
"""
import docx, re, json

BASE = "D:/app/Bandizip/temp/"
QFILE = BASE + "BNZ.6b3350b3102a3ac7/Java第1-10章及B卷剩余考点_基础题库_题目卷.docx"
AFILE = BASE + "BNZ.6b3350b8102a515c/Java第1-10章及B卷剩余考点_基础题库_答案解析卷.docx"
NUM = r"((?:\d{1,2}|B)-\d{1,2})"
OPT = re.compile(r"^([A-D])[．.、]\s*(.*)$")

# 章号 -> 知识点叶子
CH_KP = {
    "1": "Java·源文件与程序结构",
    "2": "Java·数据类型与运算符",
    "3": "Java·流程控制",
    "4": "Java·类与对象",
    "5": "Java·继承与多态",
    "6": "Java·接口",
    "7": "Java·异常处理",
    "9": "Java·Swing与事件处理",
    "10": "Java·输入输出流",
    "B": "Java·线程与同步",
}
# 考点关键词覆盖（细分到叶子）
def map_kp(num, focus):
    if "final" in focus or "abstract 类" in focus or "abstract方法" in focus or "abstract 方法" in focus:
        return "Java·final与抽象类"
    if "构造方法" in focus and num.startswith("4-"):
        return "Java·构造方法与重载"
    if "方法重载" in focus or "this 关键字" in focus:
        return "Java·构造方法与重载"
    return CH_KP.get(num.split("-")[0], "Java·源文件与程序结构")

def parse_q():
    d = docx.Document(QFILE)
    paras = [p.text.strip() for p in d.paragraphs if p.text.strip()]
    blocks = []
    cur = None
    for t in paras:
        m = re.match(r"^" + NUM + r"\u3000", t)
        if m:
            cur = {"num": m.group(1), "stem": t[len(m.group(0)):].strip(), "lines": []}
            blocks.append(cur)
        elif re.match(r"^第\d{1,2}章|^B卷剩余考点：", t):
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
        m = re.match(r"^" + NUM + r"\u3000【答案】(.*)$", t)
        if m:
            cur = {"num": m.group(1), "answer": m.group(2).strip(), "focus": "", "analysis": ""}
            ans[cur["num"]] = cur
        elif cur is not None:
            if t.startswith("【考点】"):
                cur["focus"] = t.replace("【考点】", "", 1).strip()
            elif t.startswith("【解析】"):
                cur["analysis"] = t.replace("【解析】", "", 1).strip()
    return ans

def main():
    qb = parse_q()
    ab = parse_a()
    assert len(qb) == 98, "题目卷题数=" + str(len(qb))
    assert len(ab) == 98, "答案卷题数=" + str(len(ab))
    assert [b["num"] for b in qb] == list(ab.keys()), "题号顺序不一致"

    out = []
    stat = {}
    for idx, b in enumerate(qb, 1):
        num = b["num"]
        info = ab[num]
        ans_txt = info["answer"]
        focus = info["focus"]
        analysis = info["analysis"]
        stem = b["stem"]
        opts = [(OPT.match(l).group(1), OPT.match(l).group(2).strip())
                for l in b["lines"] if OPT.match(l)]
        code_lines = [l for l in b["lines"] if not OPT.match(l)]

        q = {
            "id": "javach110-%03d" % idx,
            "kp": map_kp(num, focus),
        }
        if opts:
            assert len(opts) == 4 and [o[0] for o in opts] == list("ABCD"), (num, opts)
            assert re.fullmatch(r"[A-D]", ans_txt), (num, ans_txt)
            q["type"] = "single"
            q["stem"] = stem
            q["options"] = [o[1] for o in opts]
            q["answer"] = [ord(ans_txt) - 65]
            q["analysis"] = analysis
            q["difficulty"] = 1 if idx % 3 else 2
        elif ans_txt in ("对", "错"):
            q["type"] = "judge"
            # 去掉题干末尾的空括号（判断题统一不带括号）
            q["stem"] = re.sub(r"[（(]\s*[）)]\s*$", "", stem).strip()
            q["options"] = ["正确", "错误"]
            q["answer"] = [0 if ans_txt == "对" else 1]
            q["analysis"] = analysis
            q["difficulty"] = 1
        elif code_lines or re.search(r"阅读程序|写出.{0,6}运行结果|写出下列程序|程序输出", stem) or "运行结果" in ans_txt:
            q["type"] = "short"
            q["stem"] = stem + ("\n" + "\n".join(code_lines) if code_lines else "")
            q["options"] = None
            q["answer"] = ("参考答案：" + ans_txt + "\n解析：" + analysis)
            q["analysis"] = analysis
            q["difficulty"] = 3
        else:
            q["type"] = "blank"
            q["stem"] = stem
            q["options"] = None
            parts = [p.strip() for p in re.split(r"[；;]", ans_txt) if p.strip()]
            q["answer"] = parts if parts else [ans_txt]
            q["analysis"] = analysis
            q["difficulty"] = 2
        q["tag"] = "1-10章基础练习"
        out.append(q)
        stat[q["type"]] = stat.get(q["type"], 0) + 1

    with open("java110_questions.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print("生成", len(out), "题，题型分布:", stat)
    kpstat = {}
    for q in out:
        kpstat[q["kp"]] = kpstat.get(q["kp"], 0) + 1
    print("知识点分布:", json.dumps(kpstat, ensure_ascii=False))
    print("=== 样例 ===")
    for t in ("single", "judge", "blank", "short"):
        ex = next(q for q in out if q["type"] == t)
        print("[" + t + "]", json.dumps(ex, ensure_ascii=False)[:300])

if __name__ == "__main__":
    main()
