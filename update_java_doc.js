/* 将 knowledge_docs.js 中 Java 文档由旧105题替换为新98题，并重建 KP_ANCHORS["Java"] */
const fs = require("fs");
const vm = require("vm");

const bankCode = fs.readFileSync("data/question_bank.js", "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(bankCode + ";this.QUESTIONS=QUESTIONS;this.SUBJECTS=SUBJECTS;", ctx);
const Q = ctx.QUESTIONS;

const ansLetter = ans => (ans || []).map(i => String.fromCharCode(65 + i)).join("");
const fillStem = (stem, letter) =>
  String(stem || "").replace(/（\s*　+\s*）|（\s+）|\(\s*\)/, "【" + letter + "】");
const optLines = opts => (opts || [])
  .map((o, i) => "- " + String.fromCharCode(65 + i) + "、" + String(o).replace(/\n/g, " "))
  .join("\n");
const blankAns = ans => {
  const circ = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧"];
  const arr = Array.isArray(ans) ? ans : [ans];
  return arr.map((a, i) => (arr.length > 1 ? circ[i] + " " : "") +
    String(a).split("||")[0].trim().replace(/\n/g, " ")).join("  ");
};
const shortAns = ans => String(ans || "").replace(/^参考答案[：:]\s*/, "").trim();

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
    } else if (t === "short" || t === "calc") {
      lines.push(qi + "、" + q.stem);
      lines.push("参考答案：" + shortAns(q.answer));
      lines.push("");
    }
  });
  return lines.join("\n");
}

/* 1-10章基础练习 98 题，按知识点分组排序 */
const ja = Q.filter(q => q.tag === "1-10章基础练习");
const kpOrder = [], jaByKp = {};
ja.forEach(q => { if (!(q.kp in jaByKp)) { kpOrder.push(q.kp); jaByKp[q.kp] = []; } jaByKp[q.kp].push(q); });
const jaSorted = kpOrder.flatMap(kp => jaByKp[kp]);
const content = buildDoc(jaSorted, "Java 第1-10章及B卷剩余考点基础练习·题库");
const docObj = { title: "Java 第1-10章及B卷剩余考点基础练习·题库（98 题）", type: "md", content };

/* 扫描 ## 章节生成锚点 */
const ls = content.split("\n");
const anchors = {};
ls.forEach((l, i) => {
  const m = l.match(/^##\s+(.+)$/);
  if (m) anchors[m[1].trim()] = { doc: 0, line: i };
});
console.log("Java 文档章节/锚点数=", Object.keys(anchors).length);
console.log("Java 文档行数=", ls.length);

/* 替换 KNOWLEDGE_DOCS["Java"] 数组内容 */
let src = fs.readFileSync("data/knowledge_docs.js", "utf8");
const eol = src.includes("\r\n") ? "\r\n" : "\n";
const mDoc = src.match(/( "Java": \[\r?\n)[\s\S]*?(\r?\n \])/);
if (!mDoc) { console.error("!! 未找到 Java 文档数组"); process.exit(1); }
function serializeDoc(d, indent) {
  return indent + JSON.stringify(d, null, 1).replace(/\n/g, "\n" + indent);
}
const javaDocStr = " " + serializeDoc(docObj, "  ");
src = src.slice(0, mDoc.index) + mDoc[1] + javaDocStr + mDoc[2] + src.slice(mDoc.index + mDoc[0].length);

/* 替换 KP_ANCHORS["Java"] 对象（Java 为最后一个键，其后仅剩 KP_ANCHORS 的 };） */
const anchorBody = JSON.stringify(anchors, null, 1).replace(/\n/g, eol);
const ancIdx = src.indexOf(' "Java": {');
if (ancIdx < 0) { console.error("!! 未找到 Java 锚点对象"); process.exit(1); }
src = src.slice(0, ancIdx) + ' "Java": ' + anchorBody + eol + "};" + eol;

fs.writeFileSync("data/knowledge_docs.js", src);

/* 校验语法与统计 */
const ctx2 = {};
vm.createContext(ctx2);
vm.runInContext(src + ";this.KNOWLEDGE_DOCS=KNOWLEDGE_DOCS;this.KP_ANCHORS=KP_ANCHORS;", ctx2);
console.log("Java 文档数=", ctx2.KNOWLEDGE_DOCS["Java"].length,
            "title=", ctx2.KNOWLEDGE_DOCS["Java"][0].title);
const lines = ctx2.KNOWLEDGE_DOCS["Java"][0].content.split("\n");
let q = 0, badge = 0, opt = 0, ansLine = 0, curAns = null;
lines.forEach(l => {
  const t = l.trim();
  if (/^\d{1,3}、/.test(t)) { q++; const m = t.match(/【([A-D])】/); curAns = m ? m[1] : null; if (m) badge++; }
  else if (/^(参考答案|答案)[：:]/.test(t)) ansLine++;
  else if (/^- ([A-D])、/.test(t)) { const m = t.match(/^- ([A-D])、/); if (curAns && m[1] === curAns) opt++; }
});
console.log("题号行=", q, "题干【X】=", badge, "应标注正确选项=", opt, "答案行=", ansLine);
console.log("锚点命中=", Object.values(ctx2.KP_ANCHORS["Java"]).filter(a => /^## /.test(lines[a.line] || "")).length,
            "/", Object.keys(ctx2.KP_ANCHORS["Java"]).length);
