const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/index.template.html'),'utf8');
test('the informational footer hides at 820px and Help retains access to About',()=>{
  assert.ok(source.includes('@media(max-width:820px){[data-bk-footer]{display:none!important}}'));
  assert.equal((source.match(/<footer data-bk-footer>/g)||[]).length,1);
  assert.match(source,/<dialog\b[^>]*data-bk-panel="help"[\s\S]*?<details [^>]*data-bk-about[\s\S]*?data-bk-license[\s\S]*?<\/dialog>/);
});
