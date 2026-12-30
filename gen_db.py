# -*- coding: utf-8 -*-
"""解析《数据库原理模拟试卷及参考答案(2).docx》导出的 db_doc_seq.json，
生成 26 题题库数据 + 操作系统样式文档内容 + 13 知识点锚点。"""
import json, re

seq = json.load(open('db_doc_seq.json', encoding='utf-8'))
P = {s['idx']: s['text'] for s in seq if s['kind'] == 'p'}
T = {s['idx']: s['rows'] for s in seq if s['kind'] == 'tbl'}

# ---------- 知识点树（6 模块 13 叶子） ----------
SUBJECT_TREE = {
    "name": "数据库原理",
    "children": [
        {"name": "数据库基础", "children": [
            "DB·数据库基本概念与DBMS", "DB·三级模式与数据独立性"]},
        {"name": "关系模型与完整性", "children": [
            "DB·关系数据结构与码", "DB·关系代数", "DB·完整性约束"]},
        {"name": "数据库安全与授权", "children": [
            "DB·存取控制与授权"]},
        {"name": "规范化理论", "children": [
            "DB·函数依赖", "DB·范式与规范化"]},
        {"name": "事务与并发控制", "children": [
            "DB·事务与故障恢复", "DB·并发控制与封锁"]},
        {"name": "数据库设计与SQL应用", "children": [
            "DB·数据库设计与E-R图", "DB·SQL数据定义与查询", "DB·存储过程与触发器"]},
    ]
}

# ---------- 选择题答案表 T3 ----------
selAns = {}
for row in T[3][1:]:
    no, letter, analysis = row[0].strip(), row[1].strip(), row[2].strip()
    selAns[int(no)] = (letter, analysis)

# ---------- 填空题答案表 T4 ----------
fillAns = {}
for row in T[4][1:]:
    no, cnt, ans = row[0].strip(), row[1].strip(), row[2].strip()
    fillAns[int(no)] = ans

# 选择题 kp 映射（按题号）
SEL_KP = {
    1: "DB·数据库基本概念与DBMS", 2: "DB·三级模式与数据独立性",
    3: "DB·关系数据结构与码", 4: "DB·关系代数", 5: "DB·完整性约束",
    6: "DB·存取控制与授权", 7: "DB·函数依赖", 8: "DB·范式与规范化",
    9: "DB·事务与故障恢复", 10: "DB·并发控制与封锁",
}
# 填空题 kp 映射
FILL_KP = {
    1: "DB·数据库基本概念与DBMS", 2: "DB·三级模式与数据独立性",
    3: "DB·关系数据结构与码", 4: "DB·关系代数", 5: "DB·完整性约束",
    6: "DB·存取控制与授权", 7: "DB·函数依赖", 8: "DB·事务与故障恢复",
    9: "DB·并发控制与封锁", 10: "DB·SQL数据定义与查询", 11: "DB·存取控制与授权",
}
# 同义答案（填空按空拆分后）
FILL_SYN = {
    4: ["选择（σ）||选择||σ", "投影（π）||投影||π"],
    7: ["传递", "2NF||第二范式||2NF（第二范式）"],
    8: ["隔离性", "UNDO||撤销||UNDO（撤销）"],
    10: ["PRIMARY KEY", "FOREIGN KEY", "REFERENCES"],
    11: ["GRANT", "REVOKE", "WITH GRANT OPTION"],
}

def split_options(lines):
    """把选项段落列表拆成 4 个选项文本（支持逐行与同行分隔）。"""
    buf = "\n".join(lines)
    # 按 A. / B. / C. / D. 切分（全角多空格或行首分隔）
    parts = re.split('(?:^|\\n|\\u3000{2,}| {2,})([A-D])[．.、]\\s*', buf)
    opts = {}
    for k in range(1, len(parts), 2):
        letter = parts[k]
        val = parts[k + 1].strip().replace('\n', ' ').strip()
        opts[letter] = val
    return [opts.get(L, '') for L in 'ABCD']

# ---------- 提取 10 道选择题 ----------
sel_blocks = []
cur = None
for idx in range(7, 35):
    text = P.get(idx, '')
    m = re.match('^(\\d{1,2})\\.（\\u3000）(.*)$', text)
    if m:
        cur = {'no': int(m.group(1)), 'stem': m.group(2).strip(), 'opts': []}
        sel_blocks.append(cur)
    elif cur is not None:
        cur['opts'].append(text)
assert len(sel_blocks) == 10, '选择题数=' + str(len(sel_blocks))

questions = []
for b in sel_blocks:
    no = b['no']
    letter, analysis = selAns[no]
    opts = split_options(b['opts'])
    assert all(opts), '选项缺失: ' + str(no) + ' ' + str(opts)
    stem = b['stem']
    # 题干末尾空括号用于文档替换【X】，题库保留原样
    questions.append({
        'id': 'db-%03d' % no,
        'kp': SEL_KP[no],
        'tag': '数据库原理模拟试卷',
        'type': 'single',
        'stem': stem,
        'options': opts,
        'answer': [ord(letter) - 65],
        'analysis': analysis,
        'difficulty': 1 if no <= 6 else 2,
    })

# ---------- 提取 11 道填空题 ----------
fill_blocks = {}
for idx in range(37, 48):
    m = re.match(r'^(\d{1,2})\.\s*(.*)$', P.get(idx, ''))
    if m:
        fill_blocks[int(m.group(1))] = m.group(2).strip()
assert len(fill_blocks) == 11, '填空题数=' + str(len(fill_blocks))

for no in range(1, 12):
    stem = fill_blocks[no]
    stem = re.sub(r'（\d+\s*分）\s*$', '', stem).strip()
    raw_ans = fillAns[no]
    if no in FILL_SYN:
        ans = FILL_SYN[no]
    else:
        ans = [x.strip() for x in re.split(r'[；;]', raw_ans) if x.strip()]
    # 校验空数与答案数一致
    blanks = len(re.findall(r'_+', stem))
    assert blanks == len(ans), '填空空数不符: 题%d 空=%d 答案=%d' % (no, blanks, len(ans))
    questions.append({
        'id': 'db-%03d' % (10 + no),
        'kp': FILL_KP[no],
        'tag': '数据库原理模拟试卷',
        'type': 'blank',
        'stem': stem,
        'options': None,
        'answer': ans,
        'analysis': '',
        'difficulty': 2,
    })

# ---------- 提取 5 道应用题（题干 + 参考答案） ----------
def block(a, b):
    return '\n'.join(P[i] for i in range(a, b + 1) if i in P)

# 应用题1：数据库设计步骤与 E-R 图
app1_stem = block(50, 55)
er_rows = '\n'.join(['| ' + ' | '.join(r) + ' |' for r in T[5][:1]] +
                    ['| ' + ' | '.join(['---'] * len(T[5][0])) + ' |'] +
                    ['| ' + ' | '.join(r) + ' |' for r in T[5][1:]])
app1_ans = '\n'.join([
    '参考答案：',
    P[83], P[84],
    'E-R 图实体、属性与联系说明：',
    er_rows,
    P[91],
])
# 应用题2：E-R 转关系模式 + AI SQL 解释纠错
app2_stem = block(56, 60).replace('SQL 语句：', 'SQL 语句：\n' + T[1][0][0])
app2_ans = '\n'.join([
    '参考答案：',
    P[93], T[6][0][0], P[94],
    P[96], P[97],
])
# 应用题3：范式规范化 + 存储过程 + AI 测试代码审核
app3_stem = block(61, 64).replace('（3）以下为 AI 生成的', '（3）以下为 AI 生成的')
app3_stem += '\n' + T[2][0][0]
app3_ans = '\n'.join([
    '参考答案：',
    P[99], T[7][0][0],
    P[100], T[8][0][0],
    P[102], T[9][0][0],
])
# 应用题4：SQL 综合应用
app4_stem = block(65, 69)
app4_ans = '\n'.join([
    '参考答案：',
    P[104], T[10][0][0],
    P[105], T[11][0][0],
    P[106], T[12][0][0],
    P[107], T[13][0][0],
    P[108],
])
# 应用题5：安全性、完整性与触发器
app5_stem = block(70, 73)
app5_ans = '\n'.join([
    '参考答案：',
    P[110], T[14][0][0], P[111],
    P[112], T[15][0][0],
    P[113], T[16][0][0], P[114],
])

APPS = [
    (app1_stem, app1_ans, "DB·数据库设计与E-R图"),
    (app2_stem, app2_ans, "DB·SQL数据定义与查询"),
    (app3_stem, app3_ans, "DB·存储过程与触发器"),
    (app4_stem, app4_ans, "DB·SQL数据定义与查询"),
    (app5_stem, app5_ans, "DB·存储过程与触发器"),
]
for i, (stem, ans, kp) in enumerate(APPS, 1):
    stem = re.sub(r'^\d+\.\s*', '', stem)   # 去掉原卷大题号，文档统一用 21+i、
    questions.append({
        'id': 'db-%03d' % (21 + i),
        'kp': kp,
        'tag': '数据库原理模拟试卷',
        'type': 'short',
        'stem': stem,
        'options': None,
        'answer': ans,
        'analysis': '',
        'difficulty': 3,
    })

assert len(questions) == 26, '总题数=' + str(len(questions))

# ---------- 生成文档内容（操作系统样式，按试卷三大题型分章，题号 1..26） ----------
doc_lines = []
anchors = {}   # kp -> 首次出现的真实文本行号
text_line = 0  # 已写入的真实文本行数（含多行题干内部换行）
def rec(line, kp=None):
    global text_line
    doc_lines.append(line)
    if kp and kp not in anchors:
        anchors[kp] = text_line
    text_line += line.count('\n') + 1

rec('# 数据库原理模拟试卷·题库'); rec('')
rec('## 一、选择题（共 10 小题，每小题 2 分，共 20 分）'); rec('')
for q in questions[:10]:
    no = int(q['id'].split('-')[1])
    letter = 'ABCD'[q['answer'][0]]
    stem = re.sub('（\\u3000\\u3000）', '【' + letter + '】', q['stem'])
    rec('%d、%s' % (no, stem), q['kp']); rec('')
    for L, opt in zip('ABCD', q['options']):
        rec('- %s、%s' % (L, opt))
    rec(''); rec('解析：' + q['analysis']); rec('')

rec('## 二、填空题（共 11 小题，20 空，每空 1 分，共 20 分）'); rec('')
for q in questions[10:21]:
    no = int(q['id'].split('-')[1])
    rec('%d、%s' % (no, q['stem']), q['kp']); rec('')
    ans_text = '；'.join(a.split('||')[0] for a in q['answer'])
    rec('答案：' + ans_text); rec('')

rec('## 三、应用题（共 5 大题，共 60 分）'); rec('')
rec('说明：以下各题涉及的关系模式如下（SQL 语法以通用关系数据库 MySQL 为准）：')
rec('学生(学号, 姓名, 性别, 专业, 入学年份)　　课程(课程号, 课程名, 学分, 开课学院, 工号)')
rec('教师(工号, 姓名, 职称, 所属学院)　　选课(学号, 课程号, 成绩)'); rec('')
for i, q in enumerate(questions[21:], 1):
    rec('%d、%s' % (21 + i, q['stem']), q['kp']); rec('')
    for ln in q['answer'].split('\n'):
        rec(ln)
    rec('')

content = '\n'.join(doc_lines) + '\n'
final_lines = content.split('\n')
all_leaves = [lf for ch in SUBJECT_TREE['children'] for lf in ch['children']]
assert len(anchors) == 13, '锚点数=' + str(len(anchors))
assert set(anchors.keys()) == set(all_leaves), '锚点键与叶子不一致'
for k, v in anchors.items():
    assert re.match(r'^\d{1,3}、', final_lines[v] or ''), '锚点未命中题号行: ' + k + ' line=' + str(v)

payload = {
    'subjectTree': SUBJECT_TREE,
    'questions': questions,
    'docTitle': '数据库原理模拟试卷·题库（26 题）',
    'docContent': content,
    'anchors': anchors,
}
json.dump(payload, open('db_payload.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('生成成功：题目=', len(questions), '单选=', sum(1 for q in questions if q['type']=='single'),
      '填空=', sum(1 for q in questions if q['type']=='blank'),
      '应用=', sum(1 for q in questions if q['type']=='short'))
print('文档行数=', len(doc_lines), '锚点数=', len(anchors))
print('=== 锚点 ===')
for k, v in anchors.items():
    print(' ', k, 'line=' + str(v), '→', final_lines[v][:60])
