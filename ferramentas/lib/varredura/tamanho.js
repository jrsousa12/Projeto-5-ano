// Varredura: limite de tamanho (CLAUDE.md, seção 1): código acima de 300 linhas.
import { CODIGO, ler } from './arquivos.js';

const LIMITE = 300;
const IDEAL = 200;
const CODIGO_E_ESTILO = /\.(js|mjs|css|html|sh)$/;

export function conferirTamanho(raiz, arquivos) {
  const achados = [];
  for (const f of arquivos.filter((x) => CODIGO_E_ESTILO.test(x))) {
    const linhas = ler(raiz, f).split('\n').length - 1;
    if (linhas > LIMITE) achados.push({ tipo: 'erro', grupo: 'Tamanho', arquivo: f, msg: `${linhas} linhas (limite ${LIMITE}): modularizar` });
    else if (linhas > IDEAL && CODIGO.test(f)) achados.push({ tipo: 'info', grupo: 'Tamanho', arquivo: f, msg: `${linhas} linhas (ideal até ${IDEAL})` });
  }
  return achados;
}
