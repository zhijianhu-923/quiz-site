/* 把离散数学文档中的选择题统一为操作系统文档样式：
 * 1) 题干「【选择题】…（X）」/「N. …（  ）」→「N、【题干】…【X】」
 * 2) 同行选项「A. …  B. …  C. …  D. …」→ 每行「- A、…」bullet（正确项由 notes.html 自动绿色高亮）
 * 3) 卷末集中答案回填到题干；「【答案】}…」→「答案：…」；卷末答案表加「答案：」前缀绿色高亮
 * 用法：node normalize_dm_doc.js 预览；node normalize_dm_doc.js --write 落盘 */
const fs = require("fs");
const vm = require("vm");
const WRITE = process.argv.includes("--write");
const FILE = "data/knowledge_docs.js";

const src = fs.readFileSync(FILE, "utf8");
let documentText;
{
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src + ";this.KNOWLEDGE_DOCS=KNOWLEDGE_DOCS;", ctx);
  documentText = ctx.KNOWLEDGE_DOCS["离散数学"][0].content;
}
const lines = documentText.split("\n");

/* 从卷末答案表解析「1.A  2.C ...」→ {1:'A',2:'C',...} */
function parseAnswerTable(s) {
  const map = {};
  const re = /(\d{1,2})\s*[.、]\s*([A-D])/g;
  let m;
  while ((m = re.exec(s))) map[+m[1]] = m[2];
  return map;
}
/* 找出卷末「# 试卷（一）参考答案」「# 试卷（二）参考答案」后的单选答案表 */
const ansTableByPaper = {};
for (let i = 0; i < lines.length; i++) {
  const t = lines[i].trim();
  if (/^#\s*试卷[（(][一二][)）]参考答案/.test(t)) {
    // 紧随「一、单项选择题」之后的第一行答案
    for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
      const tj = lines[j].trim();
      if (/^一、单项选择题/.test(tj)) continue;
      const m = parseAnswerTable(tj);
      if (Object.keys(m).length >= 5) { ansTableByPaper[i] = m; break; }
    }
  }
}
/* 标记每个试卷区域使用的答案表：# 试卷（一）→ 第一个参考答案，# 试卷（二）→ 第二个 */
const paperTables = Object.values(ansTableByPaper);
let curPaperAns = null;
let paperIdx = 0;

/* 拆分同行选项行 → 数组 [{letter, text}] */
function splitOptions(line) {
  const re = /(?:^| {2,})([A-D])\.[ \t]*/g;
  const marks = [];
  let m;
  while ((m = re.exec(line))) marks.push({ letter: m[1], start: m.index, end: m.index + m[0].length });
  if (marks.length < 2) return null;
  const opts = [];
  for (let k = 0; k < marks.length; k++) {
    const content = line.slice(marks[k].end, k + 1 < marks.length ? marks[k + 1].start : line.length).trim();
    opts.push({ letter: marks[k].letter, text: content });
  }
  return opts;
}

const out = [];
let outlineQNo = 0;      // 提纲选择题连续编号
let convertedQ = 0, convertedOptLines = 0, backfilled = 0, ansLines = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const t = line.trim();

  /* 检测试卷标题，切换答案表 */
  if (/^#\s*试卷[（(][一二][)）](?!.*参考答案)/.test(t)) {
    curPaperAns = paperTables[paperIdx++] || null;
  }
  /* 检测参考答案标题后的答案表行，加「答案：」前缀；退出试卷题干回填模式 */
  if (/^#\s*试卷[（(][一二][)）]参考答案/.test(t)) {
    curPaperAns = null;
    out.push(line);
    // 之后紧邻的「一、单项选择题」答案行与「二、填空题」答案行都在下面循环处理
    continue;
  }

  /* 1) 提纲选择题：【选择题】/【选择N】题干（X） */
  let m = t.match(/^【选择(?:题|\d*)】(.*)（\s*([A-Da-d])\s*）\s*$/);
  if (m) {
    outlineQNo++;
    const stem = m[1].trim();
    convertedQ++;
    out.push(outlineQNo + "、" + stem + "【" + m[2].toUpperCase() + "】", "");
    continue;
  }
  /* 提纲选择题无末尾（X）但含选项的（如「一定是哈密顿图的是：完全图Kn(n≥3)」）保留原样 */

  /* 2) 试卷单选题：N. 题干（  ） 且处于试卷答案表区域 */
  if (curPaperAns) {
    m = t.match(/^(\d{1,2})\.\s*(.*)（\s*）\s*$/);
    if (m) {
      const qno = +m[1];
      const ans = curPaperAns[qno];
      if (ans) {
        backfilled++;
        convertedQ++;
        out.push(qno + "、" + m[2].trim() + "【" + ans + "】", "");
        continue;
      }
    }
  }

  /* 3) 同行选项行 → 每行 bullet */
  const opts = splitOptions(t);
  if (opts) {
    opts.forEach(o => out.push("- " + o.letter + "、" + o.text));
    convertedOptLines++;
    continue;
  }

  /* 4) 遗留「【答案】}…」→「答案：…」 */
  if (/^【答案】[}）)]?/.test(t)) {
    out.push("答案：" + t.replace(/^【答案】[}）)]?\s*/, ""));
    ansLines++;
    continue;
  }

  /* 5) 卷末答案表（单选/填空汇总行，形如「1.A  2.C ...」或「1. A  2. 2 ...」）→ 加「答案：」前缀 */
  if (/^\d{1,2}\s*[.、]\s*[A-D]/.test(t) && Object.keys(parseAnswerTable(t)).length >= 5) {
    out.push("答案：" + t);
    ansLines++;
    continue;
  }
  /* 填空题答案表如「1. A  2. 2  3. 2  4. n-1  5. n-m+f=2」 */
  if (/^1[.、]\s+\S/.test(t) && /2[.、]\s+\S/.test(t) && /3[.、]\s+\S/.test(t)) {
    out.push("答案：" + t);
    ansLines++;
    continue;
  }

  out.push(line);
}

const newContent = out.join("\n");
console.log("转换统计：选择题规范化=" + convertedQ + "（含卷末回填=" + backfilled + "），同行选项行拆分=" + convertedOptLines + "，答案行高亮=" + ansLines);
console.log("行数：" + lines.length + " → " + out.length);
console.log("=== 预览关键转换片段 ===");
["1、下列关于集合幂集", "1、设集合A={1,2,3}", "答案：1.A", "答案：（1）图 G"].forEach(kw => {
  const idx = out.findIndex(l => l.includes(kw));
  if (idx >= 0) {
    console.log("--- 命中「" + kw + "」---");
    out.slice(Math.max(0, idx - 1), Math.min(out.length, idx + 6)).forEach((l, k) => console.log("  " + (Math.max(0, idx - 1) + k) + " " + l.slice(0, 100)));
  }
});

if (WRITE) {
  /* 精确替换离散数学文档的 content 字面量 */
  const anchor = '"title": "集合论与图论期末复习提纲"';
  const aIdx = src.indexOf(anchor);
  if (aIdx < 0) { console.error("!! 未找到离散数学文档标题"); process.exit(1); }
  const cKey = '"content": ';
  const cIdx = src.indexOf(cKey, aIdx);
  if (cIdx < 0) { console.error("!! 未找到 content 字段"); process.exit(1); }
  const valStart = cIdx + cKey.length;
  if (src[valStart] !== '"') { console.error("!! content 非字符串字面量"); process.exit(1); }
  // 扫描 JSON 字符串结束引号
  let p = valStart + 1, end = -1;
  while (p < src.length) {
    if (src[p] === "\\") { p += 2; continue; }
    if (src[p] === '"') { end = p; break; }
    p++;
  }
  if (end < 0) { console.error("!! 未找到 content 结束引号"); process.exit(1); }
  const oldLiteral = src.slice(valStart, end + 1);
  const newLiteral = JSON.stringify(newContent);
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const newSrc = src.slice(0, valStart) + newLiteral + src.slice(end + 1);
  fs.writeFileSync(FILE, newSrc);
  console.log("\n已写入 " + FILE + "（旧字面量 " + oldLiteral.length + " → 新 " + newLiteral.length + "，eol=" + (eol === "\r\n" ? "CRLF" : "LF") + "）");
}
