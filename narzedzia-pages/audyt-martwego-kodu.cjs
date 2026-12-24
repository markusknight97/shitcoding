'use strict';
// Konserwatywna lista kandydatów do ręcznego sprawdzenia, nigdy automatyczne usuwanie.
// Parser pochodzi z istniejącej instalacji Node, bez dodatkowych zależności.
const fs=require('node:fs'),path=require('node:path');
const parser={};new Function('exports','module',process.binding('natives')['internal/deps/acorn/acorn/dist/acorn'])(parser,{exports:parser});
const root=path.resolve(__dirname,'../assets'),refs=new Map(),declarations=[];
const generated=/^(?:dane-|podrecznik\.js$|formatowanie\.js$|sciezki\.js$)/;
function walk(node,visit,parent=null,key=''){
 if(!node||typeof node!=='object')return;
 if(Array.isArray(node)){for(const item of node)walk(item,visit,parent,key);return;}
 if(!node.type)return;visit(node,parent,key);
 for(const [childKey,value]of Object.entries(node))if(childKey!=='loc')walk(value,visit,node,childKey);
}
function pattern(node,bindings){
 if(!node)return;
 if(node.type==='Identifier'){bindings.add(node);return;}
 if(node.type==='AssignmentPattern'){pattern(node.left,bindings);return;}
 if(node.type==='RestElement'){pattern(node.argument,bindings);return;}
 if(node.type==='ObjectPattern')for(const p of node.properties)pattern(p.type==='RestElement'?p.argument:p.value,bindings);
 if(node.type==='ArrayPattern')for(const p of node.elements)pattern(p,bindings);
}
for(const name of fs.readdirSync(root).filter(n=>n.endsWith('.js')&&!generated.test(n))){
 const ast=parser.parse(fs.readFileSync(path.join(root,name),'utf8'),{ecmaVersion:'latest',sourceType:'script',locations:true}),bindings=new Set();
 walk(ast,node=>{
  if(node.type==='VariableDeclarator'){pattern(node.id,bindings);if(node.id.type==='Identifier')declarations.push({name:node.id.name,file:name,line:node.loc.start.line,kind:'variable'});}
  if(/^(?:FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/.test(node.type)){
   if(node.id){bindings.add(node.id);declarations.push({name:node.id.name,file:name,line:node.loc.start.line,kind:'function'});}
   for(const p of node.params)pattern(p,bindings);
  }
  if(node.type==='ClassDeclaration'&&node.id)bindings.add(node.id);
  if(node.type==='CatchClause')pattern(node.param,bindings);
 });
 walk(ast,(node,parent,key)=>{
  if(node.type!=='Identifier'||bindings.has(node))return;
  if(parent?.type==='MemberExpression'&&key==='property'&&!parent.computed)return;
  if((parent?.type==='Property'||parent?.type==='MethodDefinition')&&key==='key'&&!parent.computed)return;
  if(/^(?:LabeledStatement|BreakStatement|ContinueStatement)$/.test(parent?.type))return;
  refs.set(node.name,(refs.get(node.name)||0)+1);
 });
}
const candidates=declarations.filter(d=>!refs.has(d.name));
for(const d of candidates)console.log(d.file+':'+d.line+' '+d.kind+' '+d.name);
console.log('Kandydaci: '+candidates.length+'. Brak wyniku nie dowodzi użycia: wspólne nazwy w różnych zakresach są traktowane konserwatywnie.');
