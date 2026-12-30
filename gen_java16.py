# -*- coding: utf-8 -*-
"""从两份 Java 第1~6章基础练习 docx 生成 105 道结构化题目，tag=1-10章基础练习。"""
import docx, json, re
from docx.oxml.text.paragraph import CT_P
from docx.oxml.table import CT_Tbl
from docx.table import Table
from docx.text.paragraph import Paragraph

QDOC = r'D:\app\vx\wechat_files\xwechat_files\wxid_n8hbuaxz90x122_59bf\msg\attach\ee56ec6f00fbbf27c547cf8392109d9d\2026-12\Rec\6f596abc3a259fd1\F\2\Java第1-6章分知识点基础练习.docx'
ANS = json.load(open('java16_answers.json', encoding='utf8'))

# 知识点区间 -> SUBJECTS 叶子知识点
K_RANGES = [
    (1, 3,   'Java·源文件与程序结构'),    # K1
    (4, 6,   'Java·源文件与程序结构'),    # K2
    (7, 9,   'Java·数据类型与运算符'),    # K3
    (10, 12, 'Java·数据类型与运算符'),    # K4
    (13, 15, 'Java·数据类型与运算符'),    # K5
    (16, 18, 'Java·数据类型与运算符'),    # K6
    (19, 21, 'Java·流程控制'),           # K7
    (22, 24, 'Java·流程控制'),           # K8
    (25, 27, 'Java·流程控制'),           # K9
    (28, 30, 'Java·流程控制'),           # K10
    (31, 33, 'Java·流程控制'),           # K11
    (34, 36, 'Java·类与对象'),           # K12
    (37, 39, 'Java·类与对象'),           # K13
    (40, 42, 'Java·构造方法与重载'),      # K14
    (43, 45, 'Java·类与对象'),           # K15
    (46, 48, 'Java·类与对象'),           # K16
    (49, 51, 'Java·类与对象'),           # K17
    (52, 54, 'Java·构造方法与重载'),      # K18
    (55, 57, 'Java·类与对象'),           # K19
    (58, 59, 'Java·类与对象'),           # K20
    (60, 62, 'Java·继承与多态'),         # K21
    (63, 65, 'Java·继承与多态'),         # K22
    (66, 68, 'Java·继承与多态'),         # K23
    (69, 71, 'Java·继承与多态'),         # K24
    (72, 74, 'Java·final与抽象类'),      # K25
    (75, 77, 'Java·final与抽象类'),      # K26
    (78, 80, 'Java·继承与多态'),         # K27
    (81, 83, 'Java·接口'),              # K28
    (84, 86, 'Java·接口'),              # K29
    (87, 88, 'Java·接口'),              # K30
    (89, 90, 'Java·接口'),              # K31
    (91, 93, 'Java·接口'),              # K32
    (94, 96, 'Java·异常处理'),           # K33
    (97, 99, 'Java·线程与同步'),         # K34
    (100,102,'Java·输入输出流'),         # K35
    (103,105,'Java·Swing与事件处理'),    # K36
]

def kp_of(no):
    for a, b, kp in K_RANGES:
        if a <= no <= b:
            return kp
    raise ValueError('no kp for ' + str(no))

# 按文档真实顺序读取段落与代码块表格
d = docx.Document(QDOC)
items = []
for child in d.element.body.iterchildren():
    if isinstance(child, CT_P):
        items.append(('P', Paragraph(child, d).text.strip()))
    elif isinstance(child, CT_Tbl):
        t = Table(child, d)
        items.append(('T', t.rows[0].cells[0].text.strip()))

# 收集题号行与紧随其后的代码块
raw = {}
for i, (k, v) in enumerate(items):
    if k != 'P':
        continue
    m = re.match(r'^(\d+)\. 【(判断|单选|填空|阅读)】(.*)$', v)
    if not m:
        continue
    no = int(m.group(1))
    qtype = m.group(2)
    body = m.group(3).strip()
    code = ''
    if i + 1 < len(items) and items[i + 1][0] == 'T':
        code = items[i + 1][1]
    raw[no] = (qtype, body, code)

assert len(raw) == 105 and set(raw) == set(range(1, 106)), '题目编号不全'

# 填空答案同义/容错处理
BLANK_ALT = {
    '3.14f（或 (float)3.14）': '3.14f||(float)3.14',
    'float（或 double、long）': 'float||double||long',
    '没有（不能有）': '没有||不能有',
    '数组名.length': '数组名.length||length||.length',
    'a.length': 'a.length||length',
    'setTitle(String s)': 'setTitle(String s)||setTitle',
    'true': 'true||对',
}

def parse_blank_answer(a, total_blanks):
    """按空格数拆分答案；支持 ；和 、 分隔；返回长度 == total_blanks 的数组。"""
    if total_blanks == 1:
        return [BLANK_ALT.get(a, a)]
    parts = re.split(r'[；;、]', a)
    parts = [p.strip() for p in parts if p.strip()]
    if len(parts) != total_blanks:
        raise ValueError('填空答案拆分不符: %r -> %r (期望 %d)' % (a, parts, total_blanks))
    return [BLANK_ALT.get(p, p) for p in parts]

questions = []
for no in range(1, 106):
    qtype, body, code = raw[no]
    a = ANS[str(no)]
    assert a['type'] == qtype, '题型不一致 no=%d doc=%s ans=%s' % (no, qtype, a['type'])
    stem = body
    analysis = a['analysis']
    ans_text = a['answer']
    difficulty = 1
    if qtype == '判断':
        typ = 'judge'
        stem = body.rstrip('。') + '。（　）'
        options = ['正确', '错误']
        answer = [0 if ans_text == '对' else 1]
    elif qtype == '单选':
        typ = 'single'
        m = re.match(r'^(.*?)（\s*　+\s*）(.*?)A\. (.*?)　B\. (.*?)　C\. (.*?)　D\. (.*)$', body)
        if not m:
            raise ValueError('单选格式不符 no=%d %s' % (no, body))
        stem = m.group(1) + '（　　）' + m.group(2).strip()
        options = [m.group(i).strip() for i in range(3, 7)]
        letter = ans_text.strip()
        assert letter in 'ABCD', '单选项字母异常 no=%d %s' % (no, letter)
        answer = [ord(letter) - 65]
        difficulty = 2
    elif qtype == '填空':
        typ = 'blank'
        options = None
        n = body.count('___')
        answer = parse_blank_answer(ans_text, n)
        difficulty = 2
    else:  # 阅读 -> short（自评判分，与 javach110 阅读题一致）
        typ = 'short'
        if code:
            stem = body + '\n' + code
        options = None
        answer = '参考答案：' + ans_text + '。\n解析：' + analysis
        difficulty = 3

    q = {
        'id': 'javach16-%03d' % no,
        'kp': kp_of(no),
        'type': typ,
        'stem': stem,
        'options': options,
        'answer': answer,
        'analysis': analysis,
        'difficulty': difficulty,
        'tag': '1-10章基础练习',
    }
    questions.append(q)

json.dump(questions, open('java16_questions.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
from collections import Counter
print('生成', len(questions), '题；题型分布', Counter(q['type'] for q in questions))
print('知识点分布', Counter(q['kp'] for q in questions))
for no in [1, 2, 3, 6, 12, 21, 92, 105]:
    print('---', no, json.dumps(questions[no - 1], ensure_ascii=False)[:400])
