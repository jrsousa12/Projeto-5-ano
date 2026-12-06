// Varredura: links e caminhos citados em HTML, CSS, manifest, mapa de testes e documentos.
import { dirname, join, normalize, basename } from 'node:path';
import { ler, existe, ehPasta } from './arquivos.js';

const resolver = (de, alvo) => normalize(join(dirname(de), alvo.split(/[?#]/)[0])).replace(/\\/g, '/');
const externo = (a) => !a || /^(https?:|data:|mailto:|tel:|#|javascript:|\$\{|\/\/)/.test(a) || a.includes('${');
const quebrado = (raiz, rel) => !(existe(raiz, rel) && (!ehPasta(raiz, rel) || existe(raiz, join(rel, 'index.html'))));

export function conferirReferencias(raiz, arquivos) {
  const achados = [];
  const erro = (arquivo, msg) => achados.push({ tipo: 'erro', grupo: 'Referências quebradas', arquivo, msg });
  for (const f of arquivos.filter((x) => x.endsWith('.html'))) {
    for (const [, alvo] of ler(raiz, f).matchAll(/\b(?:src|href)=["']([^"']+)["']/g)) {
      if (!externo(alvo) && quebrado(raiz, resolver(f, alvo))) erro(f, `aponta "${alvo}", que não existe`);
    }
  }
  for (const f of arquivos.filter((x) => x.endsWith('.css'))) {
    for (const [, alvo] of ler(raiz, f).matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
      if (!externo(alvo) && quebrado(raiz, resolver(f, alvo))) erro(f, `url("${alvo}") não existe`);
    }
  }
  for (const f of arquivos.filter((x) => basename(x) === 'manifest.json')) {
    const m = JSON.parse(ler(raiz, f));
    for (const i of m.icons || []) if (quebrado(raiz, resolver(f, i.src))) erro(f, `ícone "${i.src}" não existe`);
  }
  // Comandos citados nos documentos e no mapa de testes: o arquivo do comando precisa existir.
  const docs = arquivos.filter((x) => /(^|\/)(CLAUDE|PLANO|NOTAS)\.md$|mapa-testes\.json$|package\.json$/.test(x));
  for (const f of docs) {
    for (const [, alvo] of ler(raiz, f).matchAll(/\bnode\s+(?:--test\s+)?((?:ferramentas|tests)\/[\w./-]+\.m?js)\b/g)) {
      if (!alvo.includes('*') && !existe(raiz, alvo)) achados.push({ tipo: 'aviso', grupo: 'Comandos citados', arquivo: f, msg: `cita "node ${alvo}", que não existe` });
    }
  }
  return achados;
}

// Imagens que nenhum código, estilo ou conteúdo cita pelo nome (só avisa).
export function conferirImagens(raiz, arquivos, textos) {
  const imagens = arquivos.filter((x) => /^app-aluna\/img\/.*\.(webp|png|jpe?g|svg|gif)$/.test(x));
  return imagens.filter((img) => {
    const nome = basename(img).replace(/\.\w+$/, '');
    return !new RegExp(`['"\`/:]${nome.replace(/[-.]/g, '\\$&')}['"\`.]`).test(textos);
  }).map((img) => ({ tipo: 'aviso', grupo: 'Imagens sem uso', arquivo: img, msg: 'nenhum arquivo cita esta imagem' }));
}
