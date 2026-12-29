/* 更新 question_bank.js 的 Java 题库：
 * 1) 移除 java第1-6章基础练习（javach16-*）105 题
 * 2) java25年试卷b → 试卷b（45 题）
 * 3) 追加新 98 题（javach110-*，tag=1-10章基础练习）
 */
const fs = require("fs");
const questions = JSON.parse(fs.readFileSync("java110_questions.json", "utf8"));
let src = fs.readFileSync("data/question_bank.js", "utf8");
const eol = src.includes("\r\n") ? "\r\n" : "\n";

/* JSON 单行 -> 原生键名风格（去掉键名双引号），字符串值里的引号保留 */
function toJsLine(q) {
  return "  " + JSON.stringify(q).replace(/"([A-Za-z_]\w*)":/g, "$1:") + ",";
}

/* 1) 删除 javach16-* 行 */
const before = (src.match(/^\s*\{id: "javach16-/gm) || []).length;
src = src.replace(/^\s*\{id: "javach16-[^\r\n]*\r?\n/gm, "");
const after = (src.match(/^\s*\{id: "javach16-/gm) || []).length;
if (before !== 105 || after !== 0) {
  console.error("!! javach16 删除异常 before=" + before + " after=" + after);
  process.exit(1);
}

/* 2) 试卷b 标签改名 */
const bCount = (src.match(/tag: "java25年试卷b"/g) || []).length;
if (bCount !== 45) { console.error("!! 试卷b 题数异常=" + bCount); process.exit(1); }
src = src.replace(/tag: "java25年试卷b"/g, 'tag: "试卷b"');

/* 3) 在 const QUESTIONS = [ 之后插入新 98 题 */
const newLines = questions.map(toJsLine).join(eol);
const anchor = "const QUESTIONS = [" + eol;
if (!src.includes(anchor)) { console.error("!! 未找到 QUESTIONS 起始锚点"); process.exit(1); }
src = src.replace(anchor, anchor + newLines + eol);

fs.writeFileSync("data/question_bank.js", src);

/* 校验语法与统计 */
const vm = require("vm");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src + ";this.QUESTIONS=QUESTIONS;this.SUBJECTS=SUBJECTS;", ctx);
const tagStat = {};
ctx.QUESTIONS.forEach(q => { tagStat[q.tag || "(无)"] = (tagStat[q.tag || "(无)"] || 0) + 1; });
console.log("总题数=", ctx.QUESTIONS.length);
console.log("Java 标签分布:", JSON.stringify({
  "试卷b": tagStat["试卷b"], "1-10章基础练习": tagStat["1-10章基础练习"]
}));
console.log("旧标签残留 java第1-6章基础练习=", tagStat["java第1-6章基础练习"] || 0,
            "java25年试卷b=", tagStat["java25年试卷b"] || 0);
