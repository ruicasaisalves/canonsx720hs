import fs from 'node:fs';
import path from 'node:path';
import {conversor,ficheiro,sha} from './conversor.mjs';

const dir=ficheiro('entrada');
const nomes=fs.existsSync(dir)?fs.readdirSync(dir,{withFileTypes:true}).filter(x=>x.isFile()).map(x=>x.name):[];
const raws=nomes.filter(n=>/^R7200[1-5]\.RAW$/i.test(n)).sort();
const log=nomes.find(n=>/^R720\.LOG$/i.test(n));
const jpegs=nomes.filter(n=>/\.jpe?g$/i.test(n));
console.log('Registo R720.LOG presente?', Boolean(log), 'JPEG disponíveis', jpegs.length);
if(!raws.length)console.log('Teste 02 pendente. Coloca o novo R72001.RAW em entrada/.');
const {unpack,analyse}=conversor();
const vistos=new Map();
for(const nome of raws){
  const local=path.join(dir,nome);
  const tam=fs.statSync(local).size;
  if(tam!==31663200){console.log(nome,'Tamanho inesperado',tam);process.exitCode=1;continue}
  const dados=fs.readFileSync(local);
  const hash=sha(dados);
  const r=analyse(unpack(dados));
  console.log(nome,'SHA-256',hash);
  if(vistos.has(hash))console.log('Idêntico a',vistos.get(hash));
  vistos.set(hash,nome);
  console.log('Topo / centro / base',r.scores.map(x=>x.toFixed(3)).join(' / '));
  console.log(r.likely?'Padrão compatível. Falta comparar visualmente com o JPEG.':'Inconclusivo. Verificar o alinhamento e a pré-visualização.');
}
