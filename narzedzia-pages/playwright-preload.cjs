'use strict';
// Zgodność historycznych testów z odtworzonym środowiskiem na D:, bez instalacji na C:.
const Module=require('node:module'),path=require('node:path');
const legacy='C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules/playwright';
const local=path.resolve(__dirname,'../.tmp/testy/browser-tools/node_modules/playwright');
const original=Module._resolveFilename;
Module._resolveFilename=function(request,...args){
 const normalized=typeof request==='string'?request.replace(/\\/g,'/'):request;
 const resolved=(normalized===legacy||normalized==='playwright')?local:request;
 return original.call(this,resolved,...args);
};
