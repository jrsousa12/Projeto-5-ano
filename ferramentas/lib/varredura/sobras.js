// Varredura: sobras de depuração, funções esquecidas e erros de sintaxe.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join } from 'node:path';
import { CODIGO, ler, semComentarios } from './arquivos.js';

const APP = /^(app-aluna|painel-professor)\//;
const rodar = promisify(execFile);
// Montado em partes para o próprio motor não se acusar.
const PENDENCIA = new RegExp(`\\b(${['TO', 'DO'].join('')}|${['FIX', 'ME'].join('')}|${['GAMBI', 'ARRA'].join('')})\\b`);

export function conferirSobras(raiz, arquivos) {
  const achados = [];
  for (const f of arquivos.filter((x) => CODIGO.test(x))) {
    const texto = ler(raiz, f);
    const limpo = semComentarios(texto);
    texto.split('\n').forEach((l, i) => {
      if (PENDENCIA.test(l)) achados.push({ tipo: 'aviso', grupo: 'Pendências no código', arquivo: `${f}:${i + 1}`, msg: l.trim().slice(0, 90) });
    });
    if (APP.test(f)) {
      limpo.split('\n').forEach((l, i) => {
        if (/\bdebugger\b/.test(l)) achados.push({ tipo: 'erro', grupo: 'Sobras de depuração', arquivo: `${f}:${i + 1}`, msg: 'debugger esquecido' });
        if (/console\.(log|debug)\(/.test(l)) achados.push({ tipo: 'aviso', grupo: 'Sobras de depuração', arquivo: `${f}:${i + 1}`, msg: 'console.log no app' });
      });
    }
    // Funções e constantes do arquivo que não são exportadas nem usadas em lugar nenhum dele.
    for (const [, nomeF, nomeC] of limpo.matchAll(/^(?:async\s+)?function\*?\s+([\w$]+)|^const\s+([\w$]+)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[\w$]+)\s*=>/gm)) {
      const n = nomeF || nomeC;
      const vezes = (limpo.match(new RegExp(`(?<![\\w$])(?<![\\w$)\\]]\\.)${n.replace(/\$/g, '\\$')}(?![\\w$])`, 'g')) || []).length;
      if (vezes <= 1) achados.push({ tipo: 'aviso', grupo: 'Funções sem uso', arquivo: f, msg: `${n}() é criada e nunca usada` });
    }
  }
  return achados;
}

// node --check em todos os arquivos de código (em paralelo, 8 por vez).
export async function conferirSintaxe(raiz, arquivos) {
  const fila = arquivos.filter((x) => CODIGO.test(x));
  const achados = [];
  const trabalhador = async () => {
    while (fila.length) {
      const f = fila.pop();
      try { await rodar(process.execPath, ['--check', join(raiz, f)]); } catch (err) {
        const linha = String(err.stderr || '').split('\n').find((l) => /Error/.test(l)) || 'erro de sintaxe';
        achados.push({ tipo: 'erro', grupo: 'Sintaxe', arquivo: f, msg: linha.trim() });
      }
    }
  };
  await Promise.all(Array.from({ length: 8 }, trabalhador));
  return achados;
}
