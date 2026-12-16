import fs from 'node:fs';
import assert from 'node:assert/strict';
import {ficheiro} from './conversor.mjs';
const m=fs.readFileSync(ficheiro('teste02','Cartao','autotest.m'),'ascii');
assert.equal((m.match(/SaveFrame\("A\/R7200[1-5]\.RAW",0x4312A000\)/g)||[]).length,5);
assert(m.includes('Firmware Ver GM1.10A') && m.includes('Canon PowerShot SX720 HS'));
assert.equal(fs.readFileSync(ficheiro('teste02','Cartao','script.req'),'ascii'),'for DC_scriptdisk\n');
const src=fs.readFileSync(ficheiro('teste02','Abrir_primeiro.html'),'utf8').split('<script>')[1].split('</script>')[0];
class Dom {constructor(){this.children=[]} prepend(x){this.children.unshift(x)} appendChild(x){this.children.push(x)} replaceChildren(){this.children=[]} getContext(){return {putImageData:()=>{}}} click(){this.clicked=true} remove(){} }
let dom={},blob;
const {unpack,analyse,picker,grid}=new Function('document','ImageData','URL','setTimeout',src+'; return {unpack,analyse,picker,grid}')({querySelector:k=>dom[k]=new Dom(),createElement:()=>new Dom(),body:new Dom()},class {},{createObjectURL:v=>{blob=v;return 'blob:test'}},()=>{});
let w=5344,h=3950;
const raw=new Uint16Array(w*h),bytes=new Uint8Array(raw.length*1.5);
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 raw[y*w+x]=128+Math.round((((x>>1)%200+(y>>1)%200)*8)*((x&1)===(y&1)?.55:1));
}
for(let j=0,k=0;j<raw.length;j+=2){
 let a=raw[j],b=raw[j+1];
 bytes[k++]=a>>4;bytes[k++]=((a&15)<<4)|(b>>8);bytes[k++]=b&255;
}
Buffer.from(bytes.buffer).swap16();
const pix=unpack(bytes);assert.deepEqual(pix,raw);let r=analyse(pix);assert(r.likely);console.log('positive',r.ratio,r.neutral);
assert(!analyse(new Uint16Array(raw.length)).likely);
assert.throws(()=>unpack(bytes.slice(0,200)));
const a=new File([bytes],'R72001.RAW');
let seed=1234567;
for(let i=0;i<bytes.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;bytes[i]=seed>>>24;}
assert(!analyse(unpack(bytes)).likely);
picker.files=[a,new File([bytes],'R72002.RAW')];await picker.onchange();
console.log(grid.children.map(el=>el.children.map(o=>o.textContent)));
const box=grid.children[0];let go=box.children.at(-1),check=box.children.at(-2).children[0];
assert(go.disabled);check.checked=true;check.onchange();assert.equal(go.disabled,false);go.onclick();
const result=Buffer.from(await blob.arrayBuffer());assert(result.subarray(4096).equals(Buffer.from(raw.buffer)));

assert.equal(result.readUInt16LE(2),42);
assert.equal(result.length,42221696);
const incompleto=raw.slice();
incompleto.fill(0,0,1778*w);
assert.equal(analyse(incompleto).likely,false);
console.log('OK. Teste sintético e validação estática concluídos. A câmara não foi testada.');
