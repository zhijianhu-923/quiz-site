/* 将「数据结构-考试三」6 道简答题并入 question_bank.js（tag=数据结构阶段测试三）
 * 并追加为 KNOWLEDGE_DOCS["数据结构"] 第 4 篇文档。KP_ANCHORS 19 锚点已覆盖，无需改动。 */
const fs = require("fs");
const vm = require("vm");
const questions = JSON.parse(fs.readFileSync("ds_exam3_questions.json", "utf8"));

/* ---------- 1) 追加题库 ---------- */
let bank = fs.readFileSync("data/question_bank.js", "utf8");
const eol = bank.includes("\r\n") ? "\r\n" : "\n";
const toJsLine = q => "  " + JSON.stringify(q).replace(/"([A-Za-z_]\w*)":/g, "$1:") + ",";
const anchor = "const QUESTIONS = [" + eol;
if (!bank.includes(anchor)) { console.error("!! 未找到 QUESTIONS 起始锚点"); process.exit(1); }
if (bank.includes("ds3-001")) { console.error("!! 已存在 ds3 题目，避免重复追加"); process.exit(1); }
bank = bank.replace(anchor, anchor + questions.map(toJsLine).join(eol) + eol);
fs.writeFileSync("data/question_bank.js", bank);

/* ---------- 2) 构建第 4 篇文档（与操作系统样式一致：简答题题干 + 参考答案行） ---------- */
const shortAns = ans => String(ans || "").replace(/^参考答案[：:]\s*/, "").trim();
function buildDoc(qs, docTitle) {
  const lines = ["# " + docTitle, ""];
  let qi = 0, lastKp = null;
  qs.forEach(q => {
    if (q.kp && q.kp !== lastKp) { lines.push("", "## " + q.kp, ""); lastKp = q.kp; }
    qi++;
    lines.push(qi + "、" + q.stem);
    lines.push("参考答案：" + shortAns(q.answer));
    lines.push("");
  });
  return lines.join("\n");
}
/* 按知识点分组排序（保持首次出现顺序） */
const kpOrder = [], byKp = {};
questions.forEach(q => { if (!(q.kp in byKp)) { kpOrder.push(q.kp); byKp[q.kp] = []; } byKp[q.kp].push(q); });
const sorted = kpOrder.flatMap(kp => byKp[kp]);
const content = buildDoc(sorted, "数据结构阶段测试三·题库");
const docObj = { title: "数据结构阶段测试三·题库（6 题）", type: "md", content };

let docs = fs.readFileSync("data/knowledge_docs.js", "utf8");
const deol = docs.includes("\r\n") ? "\r\n" : "\n";
const docAnchor = " ]," + deol + " \"Java\": [";
if (!docs.includes(docAnchor)) { console.error("!! 未找到 数据结构数组结束边界"); process.exit(1); }
if (docs.includes("数据结构阶段测试三·题库")) { console.error("!! 文档已存在，避免重复追加"); process.exit(1); }
const indent = "  ";
const docStr = indent + JSON.stringify(docObj, null, 1).replace(/\n/g, "\n" + indent);
docs = docs.replace(docAnchor, "," + deol + docStr + deol + " ]," + deol + " \"Java\": [");
fs.writeFileSync("data/knowledge_docs.js", docs);

/* ---------- 3) 校验 ---------- */
const c = {};
vm.createContext(c);
vm.runInContext(fs.readFileSync("data/question_bank.js", "utf8") + ";globalThis.__Q=QUESTIONS;", c);
const Q = c.__Q;
const tagStat = {};
Q.forEach(q => { tagStat[q.tag || "(无)"] = (tagStat[q.tag || "(无)"] || 0) + 1; });
console.log("总题数=", Q.length, "（id 唯一=", new Set(Q.map(q => q.id)).size === Q.length, "）");
console.log("数据结构标签:", JSON.stringify({
  "数据结构阶段测试一": tagStat["数据结构阶段测试一"],
  "数据结构阶段测试二": tagStat["数据结构阶段测试二"],
  "考纲基础题110题": tagStat["考纲基础题110题"],
  "数据结构阶段测试三": tagStat["数据结构阶段测试三"],
}));
const c2 = {};
vm.createContext(c2);
vm.runInContext(docs + ";globalThis.__D=KNOWLEDGE_DOCS;globalThis.__A=KP_ANCHORS;", c2);
const dsDocs = c2.__D["数据结构"];
console.log("数据结构文档数=", dsDocs.length, "新文档 title=", dsDocs[3].title, "行数=", dsDocs[3].content.split("\n").length);
console.log("数据结构锚点数=", Object.keys(c2.__A["数据结构"]).length);
