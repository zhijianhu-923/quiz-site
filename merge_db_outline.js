const fs = require('fs');
const path = 'data/knowledge_docs.js';
let src = fs.readFileSync(path, 'utf8');
const doc = JSON.parse(fs.readFileSync('db_outline_doc.json', 'utf8'));
const objLine = '    {title:' + JSON.stringify(doc.title) + ',type:' + JSON.stringify(doc.type) +
  ',content:' + JSON.stringify(doc.content) + '}';

const start = src.indexOf('  "数据库原理": [');
if (start < 0) { console.error('未找到数据库原理文档数组'); process.exit(1); }
const end = src.indexOf('\n  ]', start);
if (end < 0) { console.error('未找到数组结束'); process.exit(1); }
let block = src.slice(start, end);
/* 在最后一个文档对象后补逗号并追加新文档 */
const lastBrace = block.lastIndexOf('}');
if (lastBrace < 0) { console.error('未找到文档对象结尾'); process.exit(1); }
block = block.slice(0, lastBrace + 1) + ',\n' + objLine + block.slice(lastBrace + 1);
src = src.slice(0, start) + block + src.slice(end);
fs.writeFileSync(path, src, 'utf8');
console.log('已追加数据库原理复习提纲文档，总字节', src.length);
