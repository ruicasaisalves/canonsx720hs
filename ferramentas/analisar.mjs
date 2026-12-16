import fs from 'node:fs';
import path from 'node:path';
import {conversor,ficheiro,sha} from './conversor.mjs';

const dir=ficheiro('entrada');
const nomes=fs.existsSync(dir)?fs.readdirSync(dir,{withFileTypes:true}).filter(x=>x.isFile()).map(x=>x.name):[];
const raws=nomes.filter(n=>/^R7200[1-5]\.RAW$/i.test(n)).sort();
const log=nomes.find(n=>/^R720\.LOG$/i.test(n));
const jpegs=nomes.filter(n=>/\.jpe?g$/i.test(n));
console.log('R720.LOG present?', Boolean(log), 'Available JPEGs', jpegs.length);
if(!raws.length)console.log('Test 02 pending. Place the new R72001.RAW in entrada/.');
const {unpack,analyse}=conversor();
const vistos=new Map();
for(const nome of raws){
  const local=path.join(dir,nome);
  const tam=fs.statSync(local).size;
  if(tam!==31663200){console.log(nome,'Unexpected size',tam);process.exitCode=1;continue}
  const dados=fs.readFileSync(local);
  const hash=sha(dados);
  const r=analyse(unpack(dados));
  console.log(nome,'SHA-256',hash);
  if(vistos.has(hash))console.log('Identical to',vistos.get(hash));
  vistos.set(hash,nome);
  console.log('Top / middle / bottom',r.scores.map(x=>x.toFixed(3)).join(' / '));
  console.log(r.likely?'Compatible pattern. Compare visually with the JPEG.':'Inconclusive. Check alignment and preview.');
}
