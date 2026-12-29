/* 补全操作系统文档 20 道空白答案【 】（git checkout 回退丢失的补全内容）。
 * 答案按操作系统教材确定，与题库/抽检对照一致。按 content 中【 】出现顺序（=题号递增）填入。 */
const fs = require("fs");
const vm = require("vm");

const docsCode = fs.readFileSync("data/knowledge_docs.js", "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(docsCode + ";this.KNOWLEDGE_DOCS=KNOWLEDGE_DOCS;", ctx);
const osDoc = ctx.KNOWLEDGE_DOCS["操作系统"][0];
const oldContent = osDoc.content;

/* 20 道空白题答案（按 content 中【 】出现顺序 = 题号 2,3,8,11,13,14,16,17,22,23,25,26,30,31,33,34,35,37,38,40） */
const answers = ["D","D","D","C","A","B","D","A","A","C","D","A","D","B","A","D","C","D","A","D"];

let idx = 0;
const newContent = oldContent.replace(/【\s*】/g, () => {
  const a = answers[idx++];
  return "【" + a + "】";
});
if (idx !== 20) { console.error("!! 空白答案数量=" + idx + "，预期 20"); process.exit(1); }

/* 抽检：题2=D, 题8=D, 题16=D, 题23=C, 题26=A, 题31=B, 题34=D, 题40=D */
const chk = (n, expect) => {
  const m = newContent.match(new RegExp(n + "、[^\\n【]*?【([A-D])】"));
  if (!m || m[1] !== expect) { console.error("!! 题" + n + " 期望" + expect + " 实际" + (m ? m[1] : "无")); process.exit(1); }
};
chk(2,"D"); chk(8,"D"); chk(16,"D"); chk(23,"C"); chk(26,"A"); chk(31,"B"); chk(34,"D"); chk(40,"D");
console.log("抽检 8 题答案正确（2D/8D/16D/23C/26A/31B/34D/40D）");

/* 空白归零、有答案【X】= 40 */
const blank = (newContent.match(/【\s*】/g) || []).length;
const filled = (newContent.match(/【\s*[A-D]\s*】/g) || []).length;
console.log("空白【 】=" + blank + "，有答案【X】=" + filled);

/* 在文件文本里把旧 content 转义串替换为新 content 转义串 */
const oldEsc = JSON.stringify(oldContent);
const newEsc = JSON.stringify(newContent);
if (!docsCode.includes(oldEsc)) { console.error("!! 文件里未找到旧 content 转义串"); process.exit(1); }
const newFile = docsCode.replace(oldEsc, newEsc);
fs.writeFileSync("data/knowledge_docs.js", newFile);
console.log("已补全操作系统 20 道空白答案，写入 data/knowledge_docs.js");
