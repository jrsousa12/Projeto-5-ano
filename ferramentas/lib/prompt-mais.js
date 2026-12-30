// Prompt do Gemini para MAIS questões de um assunto que já existe (sem lição): reaproveita as
// regras do roteiro (conteudo-gemini.md), o material de sala e lista as questões que já existem,
// para o Gemini não repetir. A resposta entra com: node ferramentas/ciclo.js <arquivo> --acrescentar
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, acharAssunto } from './arquivos.js';

// Pedido dirigido: em vez de "o que falta cobrir", as questões novas vão para descritores do Saeb com poucas
// questões. Cada questão nova traz o campo `descritor`, que manda na ligação (app-aluna/js/motor/saeb.js).
const FOCO_MAIS = {
  'ma-medidas': { exemplo: 'MA-D8', figura: 'Malha quadriculada', texto: `As 20 questões novas são só destes três tipos. Cada questão traz também o campo \`descritor\`, com o código indicado:
- **7 questões com \`"descritor": "MA-D8"\`** (habilidade EF05MA19): relações entre unidades de tempo, só com hora, minuto e segundo (2 horas e meia em minutos, 150 segundos em minutos e segundos), como manda o material de sala. Erro típico: tratar a hora como se tivesse 100 minutos.
- **7 questões com \`"descritor": "MA-D9"\`** (habilidade EF04MA22): horário de início, horário de término e duração de um acontecimento. Varie o que se pergunta e passe de uma hora para outra (das 9h45 às 11h10). Diga se é de manhã ou de tarde, ou use horas de 0 a 23.
- **6 questões com \`"descritor": "MA-D11"\`** (habilidade EF05MA20): perímetro de figuras desenhadas na malha quadriculada. Só estas 6 levam o campo \`figura\`, do tipo \`malha\`, com lados só na horizontal e na vertical. O enunciado diz "Observe a figura", usa a palavra "perímetro" e não repete as medidas dos lados. Use lado de 1 cm em 4 delas e outro valor inteiro (2 cm, 5 m) nas outras 2. São do tipo \`multipla\`. Erros típicos: contar os quadradinhos de dentro (área) e esquecer um lado.` },
  'ma-quatro-operacoes': { exemplo: 'MA-D20', hab: 'EF05MA08', texto: `As 20 questões novas são todas problemas de multiplicação ou divisão com números naturais, com a habilidade EF05MA08. Cada questão traz também o campo \`"descritor": "MA-D20"\`. Distribua assim:
- 7 de grupos iguais (tantas turmas com tantas pessoas em cada uma);
- 5 de comparação (o dobro, o triplo, 4 vezes a quantidade, a metade);
- 8 de divisão em partes iguais ou de "quantos cabem", com 3 em que o resto muda a resposta (quantos carros são precisos para levar todos?).
Toda questão conta uma situação; não pergunte conta solta nem nome de termo. Não use \`ligar\` nem \`ordenar\`. Erros típicos: somar em vez de multiplicar, trocar a divisão pela multiplicação e ignorar o resto.` },
};
const REGRAS_FIGURA = join(RAIZ, 'roteiros', 'regras-figuras.md');
// Só o modelo do tipo de figura pedido (sem as regras gerais, que valem para assunto todo com figura).
function modeloFigura(nome) {
  const t = readFileSync(REGRAS_FIGURA, 'utf8');
  const ini = t.indexOf(`**${nome}**`);
  if (ini < 0) throw new Error(`Modelo "${nome}" não está em roteiros/regras-figuras.md`);
  const fim = t.indexOf('```', t.indexOf('```json', ini) + 7) + 3;
  return `### Figura (campo \`figura\`)\nO aplicativo **desenha a figura sozinho** a partir dos dados. Não mande imagem, link nem SVG. Confira a resposta contando na própria figura.\n\n${t.slice(ini, fim)}`;
}

const trecho = (t, de, ate) => t.slice(t.indexOf(de), t.indexOf(ate)).trim();

export function montarPromptMais(id, montarPrompt, n = 20) {
  const achado = acharAssunto(id);
  if (!achado) throw new Error(`Assunto "${id}" ainda não tem conteúdo: use o prompt normal`);
  const a = achado.dados;
  const foco = FOCO_MAIS[id];
  const base = montarPrompt(id);
  const cabeca = trecho(base, '**Assunto**', '### Regras pedagógicas');
  const regras = trecho(base, '### Regras pedagógicas', '### Formato da resposta')
    .replace(/### Quantidades[\s\S]*?(?=### )/, `### Quantidades\n- \`questoes\`: **${n} questões NOVAS**, com cerca de ${Math.round(n * 0.4)} de nível 1, ${Math.round(n * 0.4)} de nível 2 e ${n - 2 * Math.round(n * 0.4)} de nível 3, misturando os tipos.\n\n`);
  const existentes = a.questoes.map((q, i) => `${i + 1}. ${q.tipo === 'vf' ? q.afirmacao : q.enunciado}`).join('\n');
  const ini = base.indexOf('"questoes": [');
  const exemploQ = base.slice(ini, base.indexOf('\n  ]\n}', ini) + 4).replaceAll('lp-exemplo', id).replaceAll('EF35LP14', foco?.hab || a.habilidades[0])
    .replaceAll('"nivel":', foco ? `"descritor": "${foco.exemplo}", "nivel":` : '"nivel":');
  return [
    `Você é professor do 5º ano do Ensino Fundamental e autor de material didático alinhado à **BNCC**. O aplicativo de revisão **Estude com a Clau** (mascote: a **Clau, uma corujinha**) já tem a lição e ${a.questoes.length} questões deste assunto. Agora escreva **${n} questões NOVAS** para as alunas treinarem mais para a prova. Não escreva lição, cartões nem resumo: **só as questões**.`,
    cabeca,
    `### Questões que JÁ EXISTEM (não repita nenhuma, nem com outras palavras)\n${existentes}\n\n${foco ? 'Use outras situações e outros números.' : 'Cubra principalmente o que as questões acima ainda não cobrem do material de sala, com outros exemplos e outros ângulos.'}`,
    foco && `### O que as questões novas devem treinar (isto manda mais que as regras abaixo)\n${foco.texto}`,
    regras,
    foco?.figura && modeloFigura(foco.figura),
    `### Formato da resposta\nResponda **somente** com um bloco JSON válido, sem comentários e sem texto antes ou depois, neste formato:\n\n\`\`\`json\n{\n  "id": "${id}",\n  "materia": "${a.materia}",\n  "titulo": "${a.titulo}",\n  "habilidades": ${JSON.stringify(a.habilidades)},\n  ${exemploQ}\n}\n\`\`\``,
    `Antes de responder, revise: (1) o JSON é válido; (2) são ${n} questões novas, nenhuma igual às que já existem; (3) todas têm \`habilidade\` da lista acima; (4) a primeira alternativa é a correta; (5) toda \`multipla\` e toda \`lacuna\` têm \`porque\` com uma frase para cada alternativa errada; (6) cada \`lacuna\` tem só um \`___\`; (7) nenhum \`ligar\` repete item (3 a 5 pares); (8) todo \`ordenar\` tem de 3 a 6 itens; (9) cerca de metade das \`vf\` é falsa; (10) todos os fatos estão corretos e de acordo com o material de sala${foco ? '; (11) toda questão tem o campo `descritor` com o código pedido' : ''}.`,
  ].filter(Boolean).join('\n\n') + '\n';
}

export const caminhoMais = (id) => join(RAIZ, 'roteiros', 'prompts', `${id}-mais.md`);
