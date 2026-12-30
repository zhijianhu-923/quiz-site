/* 追加「数据结构与算法·考纲基础题110题·题库」为 KNOWLEDGE_DOCS["数据结构"] 第 3 篇文档 */
const fs = require("fs");
const vm = require("vm");

const bankCode = fs.readFileSync("data/question_bank.js", "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(bankCode + ";this.QUESTIONS=QUESTIONS;", ctx);
const Q = ctx.QUESTIONS;

const ansLetter = ans => (ans || []).map(i => String.fromCharCode(65 + i)).join("");
const fillStem = (stem, letter) =>
  String(stem || "").replace(/（\s*　+\s*）|（\s+）|\(\s*\)/, "【" + letter + "】");
const optLines = opts => (opts || [])
  .map((o, i) => "- " + String.fromCharCode(65 + i) + "、" + String(o).replace(/\n/g, " "))
  .join("\n");
const blankAns = ans => {
  const circ = ["①", "②", "③", "④", "⑤", "⑥"];
  const arr = Array.isArray(ans) ? ans : [ans];
  return arr.map((a, i) => (arr.length > 1 ? circ[i] + " " : "") +
    String(a).split("||")[0].trim().replace(/\n/g, " ")).join("  ");
};

function buildDoc(questions, docTitle) {
  const lines = [];
  lines.push("# " + docTitle);
  lines.push("");
  let qi = 0, lastKp = null;
  questions.forEach(q => {
    if (q.kp && q.kp !== lastKp) {
      lines.push("");
      lines.push("## " + q.kp);
      lines.push("");
      lastKp = q.kp;
    }
    qi++;
    const t = q.type;
    if (t === "single" || t === "multi" || t === "judge") {
      const letter = ansLetter(q.answer);
      let stem = fillStem(q.stem, letter);
      if (!/【[A-Da-d]+】/.test(stem)) {
        stem = stem.replace(/(.*?)([。.！？!?]?\s*)$/, (m, body, punc) => body + punc + "【" + letter + "】");
      }
      lines.push(qi + "、" + stem);
      if (q.options && q.options.length) { lines.push(""); lines.push(optLines(q.options)); }
      if (q.analysis) { lines.push(""); lines.push("解析：" + String(q.analysis).replace(/\n/g, " ")); }
      lines.push("");
    } else if (t === "blank") {
      lines.push(qi + "、" + q.stem);
      lines.push("答案：" + blankAns(q.answer));
      if (q.analysis) { lines.push("解析：" + String(q.analysis).replace(/\n/g, " ")); }
      lines.push("");
    }
  });
  return lines.join("\n");
}

/* 110 题按知识点分组排序（保持首次出现顺序） */
const ds = Q.filter(q => q.tag === "考纲基础题110题");
const kpOrder = [], byKp = {};
ds.forEach(q => { if (!(q.kp in byKp)) { kpOrder.push(q.kp); byKp[q.kp] = []; } byKp[q.kp].push(q); });
const sorted = kpOrder.flatMap(kp => byKp[kp]);
const content = buildDoc(sorted, "数据结构与算法·考纲基础题110题·题库");
const docObj = { title: "数据结构与算法·考纲基础题110题·题库（110 题）", type: "md", content };

/* 追加到 KNOWLEDGE_DOCS["数据结构"] 数组末尾（在 ],\n "Java": [ 之前） */
let src = fs.readFileSync("data/knowledge_docs.js", "utf8");
const eol = src.includes("\r\n") ? "\r\n" : "\n";
const anchor = "\r\n" + " ]," + eol + " \"Java\": [";
const lfAnchor = "\n" + " ]," + eol + " \"Java\": [";
const useAnchor = src.includes(anchor) ? anchor : lfAnchor;
if (!src.includes(useAnchor)) { console.error("!! 未找到 数据结构数组结束边界"); process.exit(1); }
if (src.includes("考纲基础题110题·题库")) { console.error("!! 文档已存在，避免重复追加"); process.exit(1); }
const indent = "  ";
const docStr = indent + JSON.stringify(docObj, null, 1).replace(/\n/g, "\n" + indent);
src = src.replace(useAnchor, ",\n" + docStr + eol + " ]," + eol + " \"Java\": [");
fs.writeFileSync("data/knowledge_docs.js", src);

/* 校验 */
const ctx2 = {};
vm.createContext(ctx2);
vm.runInContext(src + ";this.KNOWLEDGE_DOCS=KNOWLEDGE_DOCS;this.KP_ANCHORS=KP_ANCHORS;", ctx2);
const dsDocs = ctx2.KNOWLEDGE_DOCS["数据结构"];
console.log("数据结构文档数=", dsDocs.length);
dsDocs.forEach((d, i) => console.log(" [" + i + "]", d.title, "行=", d.content.split("\n").length));
const lines = dsDocs[2].content.split("\n");
let q = 0, badge = 0, opt = 0, ansLine = 0, curAns = null;
lines.forEach(l => {
  const t = l.trim();
  if (/^\d{1,3}、/.test(t)) { q++; const m = t.match(/【([A-D])】/); curAns = m ? m[1] : null; if (m) badge++; }
  else if (/^答案[：:]/.test(t)) ansLine++;
  else if (/^- ([A-D])、/.test(t)) { const m = t.match(/^- ([A-D])、/); if (curAns && m[1] === curAns) opt++; }
});
console.log("新文档：题号行=", q, "题干【X】=", badge, "正确选项标注=", opt, "答案行=", ansLine, "章节数=", kpOrder.length);
console.log("锚点数=", Object.keys(ctx2.KP_ANCHORS["数据结构"]).length);
