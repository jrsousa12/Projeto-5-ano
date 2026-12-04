// Prompt do Gemini para MAIS questões de um assunto que já existe (sem lição): reaproveita as
// regras do roteiro (conteudo-gemini.md), o material de sala e lista as questões que já existem,
// para o Gemini não repetir. A resposta entra com: node ferramentas/ciclo.js <arquivo> --acrescentar
import { join } from 'node:path';
import { RAIZ, acharAssunto } from './arquivos.js';

const trecho = (t, de, ate) => t.slice(t.indexOf(de), t.indexOf(ate)).trim();

export function montarPromptMais(id, montarPrompt, n = 20) {
  const achado = acharAssunto(id);
  if (!achado) throw new Error(`Assunto "${id}" ainda não tem conteúdo: use o prompt normal`);
  const a = achado.dados;
  const base = montarPrompt(id);
  const cabeca = trecho(base, '**Assunto**', '### Regras pedagógicas');
  const regras = trecho(base, '### Regras pedagógicas', '### Formato da resposta')
    .replace(/### Quantidades[\s\S]*?(?=### )/, `### Quantidades\n- \`questoes\`: **${n} questões NOVAS**, com cerca de ${Math.round(n * 0.4)} de nível 1, ${Math.round(n * 0.4)} de nível 2 e ${n - 2 * Math.round(n * 0.4)} de nível 3, misturando os tipos.\n\n`);
  const existentes = a.questoes.map((q, i) => `${i + 1}. ${q.tipo === 'vf' ? q.afirmacao : q.enunciado}`).join('\n');
  const ini = base.indexOf('"questoes": [');
  const exemploQ = base.slice(ini, base.indexOf('\n  ]\n}', ini) + 4).replaceAll('lp-exemplo', id).replaceAll('EF35LP14', a.habilidades[0]);
  return [
    `Você é professor do 5º ano do Ensino Fundamental e autor de material didático alinhado à **BNCC**. O aplicativo de revisão **Estude com a Clau** (mascote: a **Clau, uma corujinha**) já tem a lição e ${a.questoes.length} questões deste assunto. Agora escreva **${n} questões NOVAS** para as alunas treinarem mais para a prova. Não escreva lição, cartões nem resumo: **só as questões**.`,
    cabeca,
    `### Questões que JÁ EXISTEM (não repita nenhuma, nem com outras palavras)\n${existentes}\n\nCubra principalmente o que as questões acima ainda não cobrem do material de sala, com outros exemplos e outros ângulos.`,
    regras,
    `### Formato da resposta\nResponda **somente** com um bloco JSON válido, sem comentários e sem texto antes ou depois, neste formato:\n\n\`\`\`json\n{\n  "id": "${id}",\n  "materia": "${a.materia}",\n  "titulo": "${a.titulo}",\n  "habilidades": ${JSON.stringify(a.habilidades)},\n  ${exemploQ}\n}\n\`\`\``,
    `Antes de responder, revise: (1) o JSON é válido; (2) são ${n} questões novas, nenhuma igual às que já existem; (3) todas têm \`habilidade\` da lista acima; (4) a primeira alternativa é a correta; (5) toda \`multipla\` e toda \`lacuna\` têm \`porque\` com uma frase para cada alternativa errada; (6) cada \`lacuna\` tem só um \`___\`; (7) nenhum \`ligar\` repete item (3 a 5 pares); (8) todo \`ordenar\` tem de 3 a 6 itens; (9) cerca de metade das \`vf\` é falsa; (10) todos os fatos estão corretos e de acordo com o material de sala.`,
  ].join('\n\n') + '\n';
}

export const caminhoMais = (id) => join(RAIZ, 'roteiros', 'prompts', `${id}-mais.md`);
