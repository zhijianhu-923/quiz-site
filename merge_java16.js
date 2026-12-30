/* 将 Java 第1~6章分知识点基础练习 105 题追加到 question_bank.js（tag=1-10章基础练习） */
const fs = require("fs");
const vm = require("vm");
const questions = JSON.parse(fs.readFileSync("java16_questions.json", "utf8"));
let src = fs.readFileSync("data/question_bank.js", "utf8");
const eol = src.includes("\r\n") ? "\r\n" : "\n";

function toJsLine(q) {
  return "  " + JSON.stringify(q).replace(/"([A-Za-z_]\w*)":/g, "$1:") + ",";
}
const newLines = questions.map(toJsLine).join(eol);
const anchor = "const QUESTIONS = [" + eol;
if (!src.includes(anchor)) { console.error("!! 未找到 QUESTIONS 起始锚点"); process.exit(1); }
src = src.replace(anchor, anchor + newLines + eol);
fs.writeFileSync("data/question_bank.js", src);

/* 校验语法、唯一 id、题数 */
const ctx = {};
vm.createContext(ctx);
vm.runInContext(src + ";globalThis.__Q=QUESTIONS;", ctx);
const Q = ctx.__Q;
const ids = new Set(Q.map(q => q.id));
if (ids.size !== Q.length) { console.error("!! 存在重复 id"); process.exit(1); }
const tagStat = {};
Q.forEach(q => { tagStat[q.tag || "(无)"] = (tagStat[q.tag || "(无)"] || 0) + 1; });
console.log("总题数=", Q.length, "（id 全部唯一）");
console.log("Java 标签分布:", JSON.stringify({
  "试卷b": tagStat["试卷b"], "1-10章基础练习": tagStat["1-10章基础练习"]
}));
console.log("新增 javach16-*=", Q.filter(q => q.id.startsWith("javach16-")).length);
