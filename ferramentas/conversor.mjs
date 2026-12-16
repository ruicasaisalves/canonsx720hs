import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';

export const raiz = fileURLToPath(new URL('../', import.meta.url));
export const ficheiro = (...paths) => path.join(raiz,...paths);
export const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// Usa a mesma implementação que o HTML local, sem avaliar conteúdo dos ficheiros RAW.
export function conversor(versao='02', adaptar=texto=>texto) {
  const html=fs.readFileSync(ficheiro('teste'+versao,'Abrir_primeiro.html'),'utf8');
  const js=html.split('<script>')[1].split('</script>')[0].split('function el(')[0];
  return new Function(adaptar(js)+'\nreturn {unpack,analyse,packDng};')();
}
