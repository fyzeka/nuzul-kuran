const fs=require('node:fs'),vm=require('node:vm'),cp=require('node:child_process'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),old=cp.execFileSync('git',['show','backup/pre-update-2026-11-26:index.html'],{maxBuffer:5e6}).toString();
const data=s=>s.match(/<script id="APP_DATA" type="application\/json">([\s\S]*?)<\/script>/)[1];
assert.equal(data(html),data(old),'All embedded meal and surah data must remain byte-identical');
for(const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(!match[0].includes('application/json'))new vm.Script(match[1]);
new vm.Script(fs.readFileSync('upgrade.js','utf8'));
const {surahs}=JSON.parse(data(html));for(const field of ['nuzul','official']){const list=[...surahs].sort((a,b)=>a[field]-b[field]);assert.equal(new Set(list.map(s=>s[field])).size,114);assert.equal(list[0][field],1);assert.equal(list[113][field],114);for(let i=0;i<114;i++){if(i)assert.equal(list[i-1][field],list[i][field]-1);if(i<113)assert.equal(list[i+1][field],list[i][field]+1);}}
assert(!html.includes('state.bookmarks={};state.bookmarks[current]=a;'));
assert(html.includes("KEY='nuzul_pro_v1'"),'Existing storage namespace retained');
assert(!/fetch\(|sendBeacon|XMLHttpRequest/.test(fs.readFileSync('upgrade.js','utf8')),'Extension must not transmit notes or history');
console.log('PASS: unchanged meal data; JS syntax; both 114-surah orders; legacy storage; bookmark retention; no new network transmission');
