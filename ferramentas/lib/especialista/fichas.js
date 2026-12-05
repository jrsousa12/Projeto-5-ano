// Fichas do motor especialista (ferramentas/fichas/especialista/): geral.json (ortografia, palavras
// difíceis, limites) e <materia>.json (fatos). Calibrar = editar a ficha. checarFicha confere o formato.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ } from '../arquivos.js';
import { semAcento } from './comum.js';

export const PASTA = join(RAIZ, 'ferramentas', 'fichas', 'especialista');

const cache = new Map();
export function carregar(nome) {
  if (!cache.has(nome)) {
    const arq = join(PASTA, `${nome}.json`);
    cache.set(nome, existsSync(arq) ? JSON.parse(readFileSync(arq, 'utf8')) : {});
  }
  return cache.get(nome);
}

const regexOk = (e) => { try { new RegExp(e.slice(3), 'u'); return true; } catch { return false; } };
const expressaoOk = (e) => typeof e === 'string' && e.trim() && (!e.startsWith('re:') || regexOk(e));

// Lista de erros de formato (vazia = ficha certa).
export function checarFicha(f) {
  const erros = [];
  (f.fatos || []).forEach((x, i) => {
    const onde = `fato ${i + 1}`;
    if (!Array.isArray(x.tema) || !x.tema.length || x.tema.some((p) => typeof p !== 'string' || !p || p !== semAcento(p).trim())) erros.push(`${onde}: "tema" = palavras sem acento, minúsculas`);
    if (!Array.isArray(x.errados) || !x.errados.length || !x.errados.every(expressaoOk)) erros.push(`${onde}: "errados" vazio ou inválido`);
    if (!String(x.nota ?? '').trim()) erros.push(`${onde}: falta "nota" (o fato certo)`);
    if (x.exceto !== undefined && (!Array.isArray(x.exceto) || x.exceto.some((p) => typeof p !== 'string' || p !== semAcento(p).trim()))) erros.push(`${onde}: "exceto" = palavras sem acento, minúsculas`);
    if (x.janela !== undefined && !(Number.isInteger(x.janela) && x.janela > 0)) erros.push(`${onde}: "janela" deve ser número inteiro`);
  });
  (f.ortografia || []).forEach((x, i) => { if (!expressaoOk(x.errado) || !String(x.certo ?? '').trim()) erros.push(`ortografia ${i + 1}: precisa de "errado" e "certo"`); });
  (f.dificeis || []).forEach((x, i) => { if (!String(x.palavra ?? '').trim() || !String(x.troca ?? '').trim()) erros.push(`difícil ${i + 1}: precisa de "palavra" e "troca"`); });
  return erros;
}
