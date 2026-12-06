// Motor de varredura do código: junta todas as conferências e devolve { achados, resumo }.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, listarArquivos, ler } from './arquivos.js';
import { conferirTamanho } from './tamanho.js';
import { conferirImportacoes } from './importacoes.js';
import { conferirReferencias, conferirImagens } from './referencias.js';
import { conferirSobras, conferirSintaxe } from './sobras.js';
import { conferirDuplicadas } from './duplicadas.js';

// Texto de todo o código e conteúdo, para saber se uma imagem é citada.
function todosOsTextos(raiz, arquivos) {
  const partes = arquivos.filter((f) => /\.(js|mjs|css|html|json)$/.test(f)).map((f) => ler(raiz, f));
  const pasta = join(raiz, 'app-aluna', 'conteudo');
  if (!existsSync(pasta)) return partes.join('\n');
  for (const d of readdirSync(pasta, { recursive: true }).filter((x) => String(x).endsWith('.json'))) partes.push(readFileSync(join(pasta, String(d)), 'utf8'));
  return partes.join('\n');
}

export async function varrer({ raiz = RAIZ, sintaxe = true } = {}) {
  const arquivos = listarArquivos(raiz);
  const achados = [
    ...conferirTamanho(raiz, arquivos),
    ...conferirImportacoes(raiz, arquivos),
    ...conferirReferencias(raiz, arquivos),
    ...conferirImagens(raiz, arquivos, todosOsTextos(raiz, arquivos)),
    ...conferirSobras(raiz, arquivos),
    ...conferirDuplicadas(raiz, arquivos),
    ...(sintaxe ? await conferirSintaxe(raiz, arquivos) : []),
  ];
  const conta = (t) => achados.filter((a) => a.tipo === t).length;
  return { achados, arquivos: arquivos.length, resumo: { erros: conta('erro'), avisos: conta('aviso'), info: conta('info') } };
}
