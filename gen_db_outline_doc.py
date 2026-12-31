# -*- coding: utf-8 -*-
"""将《数据库原理期末考试复习提纲（2026）.pptx》解析结果转成知识点文档 md 内容。"""
import json

out = json.load(open('db_ppt_full.json', encoding='utf8'))

lines = []
def add(s=''):
    lines.append(s)

add('# 数据库原理期末考试复习提纲（2026）')
add('王珊、杜小勇、陈红《数据库系统概论》（第六版）')

# 重复标题重命名，使目录清晰
TITLE_OVERRIDE = {
    9:  '## 第四、五章 大题参考答案（1）：按系统计借阅册数的视图',
    10: '## 第四、五章 大题参考答案（2）：列级授权与收回',
    11: '## 第四、五章 大题参考答案（3）：INSERT 触发器',
    14: '## 第六章 大题分析：参与关系范式判断与分解',
}
# 需要围栏原样保留的代码行区间（body 文本按 \n 拆分后的行索引，含起止）
CODE_RANGES = {
    9:  [(2, 7)],
    10: [(2, 7)],
    11: [(2, 12)],
    18: [(3, 8), (12, 13)],
}

for s in out:
    n = s['slide']
    if n == 1:
        continue
    title = s['title']
    body = s['body']
    add('')
    if n == 14:
        add(TITLE_OVERRIDE[14])
        # slide 14 的 title 本身是多行分析文本，逐行输出
        for ln in title.split('\n'):
            if ln.strip():
                add(ln.strip())
        for b in body:
            for ln in b.split('\n'):
                if ln.strip():
                    add(ln.strip())
        continue
    if n in TITLE_OVERRIDE:
        add(TITLE_OVERRIDE[n])
    else:
        add('## ' + title.strip())
    add('')
    ranges = CODE_RANGES.get(n, [])
    for bi, b in enumerate(body):
        blines = b.split('\n')
        # 计算该 body 段落的行索引偏移（本 PPT 每页通常仅 1 个 body 文本框）
        i = 0
        while i < len(blines):
            in_code = next((r for r in ranges if r[0] <= i <= r[1]), None)
            if in_code:
                add('```')
                while i < len(blines) and i <= in_code[1]:
                    add(blines[i])
                    i += 1
                add('```')
            else:
                ln = blines[i]
                if ln.strip():
                    if n == 18 and i == 14:
                        add('参考答案：' + ln.strip())
                    else:
                        add(ln.strip())
                i += 1

content = '\n'.join(lines)
doc = {
    'title': '数据库原理期末考试复习提纲（2026）·知识点与大题',
    'type': 'md',
    'content': content,
}
json.dump(doc, open('db_outline_doc.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('lines', len(lines), 'headings', sum(1 for l in lines if l.startswith('## ')), 'fences', content.count('```'))
