// Varredura: importações quebradas, nomes que não existem, exportações sem uso e arquivos órfãos.
import { dirname, join, normalize } from 'node:path';
import { CODIGO, ler, existe, semComentarios } from './arquivos.js';

const IMPORT = /(?:^|[;\n])\s*(import|export)\s*([\s\S]*?)\s*from\s*['"]([^'"]+)['"]/g;
const IMPORT_SOLTO = /(?:^|[;\n])\s*import\s*['"]([^'"]+)['"]/g;
const IMPORT_DINAMICO = /import\(\s*['"`]([^'"`$]+)['"`]\s*\)/g;

const nomesDe = (lista) => lista.split(',').map((x) => x.trim()).filter(Boolean)
  .map((x) => { const [orig, novo] = x.split(/\s+as\s+/); return { orig: orig.trim(), novo: (novo || orig).trim() }; });

// Lê um módulo: o que importa (de onde e quais nomes) e o que exporta.
export function analisarModulo(texto) {
  const t = semComentarios(texto);
  const imports = [];
  const exportados = new Set();
  for (const [, tipo, corpo, de] of t.matchAll(IMPORT)) {
    const nomes = [];
    const chaves = corpo.match(/\{([\s\S]*)\}/);
    if (chaves) nomes.push(...nomesDe(chaves[1]).map((n) => n.orig));
    const padrao = corpo.replace(/\{[\s\S]*\}/, '').replace(/,/g, ' ').trim();
    if (tipo === 'import' && padrao && !padrao.startsWith('*')) nomes.push('default');
    const locais = tipo === 'import' ? [...(chaves ? nomesDe(chaves[1]).map((n) => n.novo) : []),
      ...padrao.split(/\s+/).filter((x) => x && x !== '*' && x !== 'as').slice(-1)] : [];
    imports.push({ de, nomes, tudo: /\*/.test(corpo), locais });
    if (tipo === 'export' && chaves) nomesDe(chaves[1]).forEach((n) => exportados.add(n.novo));
  }
  for (const [, de] of t.matchAll(IMPORT_SOLTO)) imports.push({ de, nomes: [], tudo: false });
  // import('...') dentro do navegador (page.evaluate dos testes) não é resolvido aqui.
  for (const [, de] of t.matchAll(IMPORT_DINAMICO)) imports.push({ de, nomes: [], tudo: true, dinamico: true });
  for (const [, n] of t.matchAll(/export\s+(?:async\s+)?(?:function\*?|const|let|var|class)\s+([\w$]+)/g)) exportados.add(n);
  for (const [, lista] of t.matchAll(/export\s*\{([^}]*)\}\s*(?!\s*from)[;\n]/g)) nomesDe(lista).forEach((n) => exportados.add(n.novo));
  for (const [, lista] of t.matchAll(/export\s+(?:const|let)\s*\{([^}]*)\}/g)) nomesDe(lista).forEach((n) => exportados.add(n.orig.split(':').pop().trim()));
  if (/export\s+default\b/.test(t)) exportados.add('default');
  return { imports, exportados };
}

const resolver = (de, alvo) => normalize(join(dirname(de), alvo)).replace(/\\/g, '/');
const local = (alvo) => alvo.startsWith('.') || alvo.startsWith('/');

// Pontos de entrada: <script src> dos HTML, service workers, ferramentas, testes e ganchos.
function entradas(raiz, arquivos) {
  const lista = new Set(arquivos.filter((f) => /^(ferramentas\/[^/]+\.js|tests\/[^/]+\.(js|mjs)|\.claude\/hooks\/|[^/]+\/sw\.js$|sw\.js$)/.test(f)));
  for (const html of arquivos.filter((f) => f.endsWith('.html'))) {
    for (const [, src] of ler(raiz, html).matchAll(/<script[^>]*\bsrc=["']([^"']+)["']/g)) lista.add(resolver(html, src));
  }
  return lista;
}

export function conferirImportacoes(raiz, arquivos) {
  const achados = [];
  const codigo = arquivos.filter((f) => CODIGO.test(f));
  const mods = new Map(codigo.map((f) => [f, analisarModulo(ler(raiz, f))]));
  const usados = new Map(codigo.map((f) => [f, new Set()]));
  const ligacoes = new Map(codigo.map((f) => [f, []]));
  for (const [f, { imports }] of mods) {
    for (const imp of imports.filter((i) => local(i.de))) {
      const alvo = resolver(f, imp.de);
      if (imp.dinamico && /^tests\//.test(f)) continue;
      if (!existe(raiz, alvo)) { achados.push({ tipo: 'erro', grupo: 'Importações', arquivo: f, msg: `importa "${imp.de}", que não existe` }); continue; }
      ligacoes.get(f).push(alvo);
      const destino = mods.get(alvo);
      if (!destino) continue;
      if (imp.tudo) { usados.get(alvo).add('*'); continue; }
      for (const n of imp.nomes) {
        usados.get(alvo).add(n);
        if (!destino.exportados.has(n)) achados.push({ tipo: 'erro', grupo: 'Importações', arquivo: f, msg: `pede "${n}" de ${alvo}, que não exporta esse nome` });
      }
    }
  }
  // Nomes importados que o arquivo nunca usa.
  for (const [f, { imports }] of mods) {
    const corpo = semComentarios(ler(raiz, f)).replace(IMPORT, '\n');
    const sobra = imports.flatMap((i) => i.locais || []).filter((n) => !new RegExp(`(?<![\\w$])${n.replace(/\$/g, '\\$')}(?![\\w$])`).test(corpo));
    if (sobra.length) achados.push({ tipo: 'aviso', grupo: 'Importações sem uso', arquivo: f, msg: sobra.join(', ') });
  }
  // Exportações que ninguém importa nem cita em outro arquivo (só avisa).
  const citado = (f, n) => codigo.some((o) => o !== f && new RegExp(`(?<![\\w$])${n.replace(/\$/g, '\\$')}(?![\\w$])`).test(ler(raiz, o)));
  for (const [f, { exportados }] of mods) {
    if (usados.get(f).has('*') || /^tests\//.test(f)) continue;
    const sobra = [...exportados].filter((n) => n !== 'default' && !usados.get(f).has(n) && !citado(f, n));
    const ehEntrada = /^ferramentas\/[^/]+\.js$/.test(f);
    if (sobra.length && !ehEntrada) achados.push({ tipo: 'aviso', grupo: 'Exportações sem uso', arquivo: f, msg: sobra.join(', ') });
  }
  // Arquivos que nenhum ponto de entrada alcança.
  const vistos = new Set();
  const fila = [...entradas(raiz, arquivos)];
  while (fila.length) { const f = fila.pop(); if (vistos.has(f)) continue; vistos.add(f); fila.push(...(ligacoes.get(f) || [])); }
  for (const f of codigo.filter((x) => !vistos.has(x))) achados.push({ tipo: 'aviso', grupo: 'Arquivos órfãos', arquivo: f, msg: 'nenhuma tela, ferramenta ou teste usa este arquivo' });
  return achados;
}
