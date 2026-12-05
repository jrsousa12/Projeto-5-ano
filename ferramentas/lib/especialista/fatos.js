// Fatos da ficha (ferramentas/fichas/especialista/<materia>.json): avisa quando um texto que a aluna
// lê como CERTO junta o tema com uma ideia errada (ex.: "baleia" seguida de "peixe").
// Não confere alternativas erradas, "porque", V ou F falsas nem frases com negação: lá o erro é de propósito.
import { palavras, frases, temNegacao, expressao, trecho } from './comum.js';

const PAPEIS = new Set(['certa', 'afirmacaoV', 'par', 'explicacao', 'dica', 'texto']);

// Prepara os fatos uma vez. "exceto": palavras que, na frase, mostram comparação ou outro caso
// (ex.: "meia" hora) e fazem pular o fato; os temas dos outros fatos do mesmo "grupo" também entram.
export function prepararFatos(ficha) {
  const fatos = ficha?.fatos || [];
  const doGrupo = (g) => fatos.filter((f) => g && f.grupo === g).flatMap((f) => f.tema);
  return fatos.map((f) => ({
    ...f,
    janela: f.janela || 6,
    achar: f.errados.map((e) => [e, expressao(e)]),
    exceto: [...new Set([...(f.exceto || []), ...doGrupo(f.grupo).filter((t) => !f.tema.includes(t))])],
  }));
}

// Posição da última palavra do tema na frase (todas as palavras do tema precisam aparecer), ou -1.
function ancora(toks, tema) {
  let fim = -1;
  for (const p of tema) {
    const i = toks.findIndex((t) => t.startsWith(p));
    if (i < 0) return -1;
    fim = Math.max(fim, i);
  }
  return fim;
}

export function conferirFrase(texto, fatos) {
  const toks = palavras(texto);
  if (!toks.length || temNegacao(toks)) return [];
  const achados = [];
  for (const f of fatos) {
    const a = ancora(toks, f.tema);
    if (a < 0) continue;
    if (toks.some((t) => f.exceto.some((x) => t.startsWith(x)))) continue;
    const fim = Math.min(toks.length, a + 1 + f.janela);
    for (const [nome, achar] of f.achar) {
      const i = achar(toks, a + 1);
      if (i >= 0 && i < fim) { achados.push({ fato: f, errado: nome }); break; }
    }
  }
  return achados;
}

// Textos (de textos.js) → avisos de fato. A certa e o par são lidos inteiros; o resto, frase a frase.
export function conferirFatos(textos, fatos) {
  if (!fatos.length) return [];
  const av = [];
  for (const t of textos.filter((x) => PAPEIS.has(x.papel))) {
    const partes = ['certa', 'par'].includes(t.papel) ? [t.texto] : frases(t.texto);
    for (const p of partes) {
      for (const { fato, errado } of conferirFrase(p, fatos)) {
        const forte = ['certa', 'afirmacaoV'].includes(t.papel);
        av.push({ id: t.id, regra: forte ? 'fatoResposta' : 'fato', detalhe: `"${errado}" junto de "${fato.tema.join(' ')}" (${t.papel}) — ${fato.nota}`, trecho: trecho(p) });
      }
    }
  }
  return av;
}
