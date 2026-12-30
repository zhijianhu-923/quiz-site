const fs = require('fs');
const vm = require('vm');
const path = 'data/knowledge_docs.js';
let src = fs.readFileSync(path, 'utf8');
const c = vm.createContext({});
vm.runInContext(fs.readFileSync(path, 'utf8') + ';globalThis.__D=KNOWLEDGE_DOCS;', c);

const FLAG = '⚠️【疑似有误】本题答案或题干可能有误，请核对原卷';
/* 文档序号 -> 需标记题号 */
const targets = { 0: [22], 1: [3, 6, 19, 21] };
let count = 0;
for (const [di, nums] of Object.entries(targets)) {
  const content = c.__D['数据结构'][Number(di)].content;
  const lines = content.split('\n');
  nums.forEach(n => {
    const line = lines.find(l => new RegExp('^' + n + '、').test(l.trim()));
    if (!line) { console.error('未找到文档' + di + '题' + n); process.exit(1); }
    /* 源码里 content 为 JSON 字符串，换行是字面 \n；定位该题干行并在其后插入警示行 */
    const escaped = line.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    const anchor = escaped + '\\n';
    const idx = src.indexOf(anchor);
    if (idx < 0) { console.error('源码未匹配 ' + di + '/' + n + ': ' + escaped.slice(0, 60)); process.exit(1); }
    const insertAt = idx + anchor.length;
    src = src.slice(0, insertAt) + FLAG + '\\n' + src.slice(insertAt);
    count++;
  });
}
fs.writeFileSync(path, src, 'utf8');
console.log('已在文档插入 ' + count + ' 条警示标记行');
