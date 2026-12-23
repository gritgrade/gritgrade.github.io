import { readFileSync } from 'node:fs';

const a = new Set(JSON.parse(readFileSync('gritgrade-live.json', 'utf8')).map(x => x.url));
const b = new Set(JSON.parse(readFileSync('gritgrade-likely.json', 'utf8')).map(x => x.url));
const aa = JSON.parse(readFileSync('gritgrade-live.json', 'utf8'));
const bb = JSON.parse(readFileSync('gritgrade-likely.json', 'utf8'));
const amap = new Map(aa.map(x => [x.url, x]));
const bmap = new Map(bb.map(x => [x.url, x]));
console.log('live', aa.length, 'likely', bb.length);
for (const u of a) if (!b.has(u)) console.log('live-only', amap.get(u).title, u);
for (const u of b) if (!a.has(u)) console.log('likely-only', bmap.get(u).title, u);
console.log('common', [...a].filter(u => b.has(u)).length);
