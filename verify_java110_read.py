# -*- coding: utf-8 -*-
"""用真实 JDK 编译运行 Java 1-10 章题库中的读程序题，核对参考答案。"""
import json, os, subprocess, tempfile, re

JDK = "D:/app/JAVA/java_jdk/bin"
q = json.load(open("java110_questions.json", encoding="utf-8"))
byId = {x["id"]: x for x in q}

# 可直接编译的完整程序（题号 -> 期望输出）
CASES = {
    "javach110-010": ("Test", "Hello Java"),
    "javach110-040": ("E", "1,100"),
    "javach110-070": ("E", "B\nC"),
    "javach110-080": ("E", "clicked"),
    "javach110-098": ("E", "ok"),
}
# 片段题，需包 main
WRAP = {
    "javach110-030": ("E", "int[] a = {3, 6, 9, 12};\nint s = 0;\nfor (int x : a) {\n    if (x == 6) continue;\n    if (x > 10) break;\n    s += x;\n}\nSystem.out.println(s);", "12"),
}

def run_case(name, code, expect, pre_a_txt=False):
    with tempfile.TemporaryDirectory() as td:
        java = os.path.join(td, name + ".java")
        with open(java, "w", encoding="utf-8") as f:
            f.write(code)
        if pre_a_txt:
            with open(os.path.join(td, "a.txt"), "w", encoding="utf-8") as f:
                f.write("Hello")
        c = subprocess.run([JDK + "/javac.exe", "-encoding", "UTF-8", java],
                           capture_output=True, text=True)
        if c.returncode != 0:
            print("  [编译失败]", name, c.stderr.strip()[:200])
            return False
        r = subprocess.run([JDK + "/java.exe", "-Dfile.encoding=UTF-8", "-cp", td, name],
                           capture_output=True, text=True, cwd=td)
        out = r.stdout.strip().replace("\r\n", "\n")
        ok = (out == expect)
        print("  [" + ("OK" if ok else "MISMATCH") + "]", name, "实际=" + repr(out), "期望=" + repr(expect))
        return ok

def main():
    allok = True
    for qid, (name, expect) in CASES.items():
        code = byId[qid]["stem"].split("\n", 1)[1]
        allok &= run_case(name, code, expect, pre_a_txt=(qid == "javach110-090")) if False else run_case(name, code, expect)
    for qid, (name, body, expect) in WRAP.items():
        code = "public class " + name + " {\n    public static void main(String[] args) {\n" + body + "\n    }\n}\n"
        allok &= run_case(name, code, expect)
    # 090 文件追加
    code090 = byId["javach110-090"]["stem"].split("\n", 1)[1]
    with tempfile.TemporaryDirectory() as td:
        with open(os.path.join(td, "E.java"), "w", encoding="utf-8") as f:
            f.write(code090)
        with open(os.path.join(td, "a.txt"), "w", encoding="utf-8") as f:
            f.write("Hello")
        c = subprocess.run([JDK + "/javac.exe", "-encoding", "UTF-8", os.path.join(td, "E.java")], capture_output=True, text=True)
        r = subprocess.run([JDK + "/java.exe", "-Dfile.encoding=UTF-8", "-cp", td, "E"], capture_output=True, text=True, cwd=td)
        content = open(os.path.join(td, "a.txt"), encoding="utf-8").read()
        ok = (content == "HelloJava")
        print("  [" + ("OK" if ok else "MISMATCH") + "]", "javach110-090", "a.txt=" + repr(content), "期望=HelloJava")
        allok &= ok
    print("\n读程序题实测结论:", "全部吻合" if allok else "存在偏差")

if __name__ == "__main__":
    main()
