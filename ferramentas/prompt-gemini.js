// Monta o prompt pronto do Gemini para um assunto: roteiro + habilidades (texto oficial) + material de sala.
// Uso: node ferramentas/prompt-gemini.js <id>      → roteiros/prompts/<id>.md
//      node ferramentas/prompt-gemini.js --todos   → um arquivo para cada assunto que ainda não tem conteúdo
//      node ferramentas/prompt-gemini.js --lote [id1,id2,id3] → roteiros/lotes/lote-N.md (sem ids: os 3 próximos sem conteúdo)
//      node ferramentas/prompt-gemini.js --mais id1[,id2] → roteiros/prompts/<id>-mais.md (20 questões a mais; ciclo.js --acrescentar)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, CONTEUDO, materias, lerJson, acharAssunto } from './lib/arquivos.js';
import { gravarLote, proximosSemConteudo } from './lib/lote.js';
import { montarPromptMais, caminhoMais } from './lib/prompt-mais.js';

const MATERIAL = join(RAIZ, 'roteiros', 'material-sala');
const PROMPTS = join(RAIZ, 'roteiros', 'prompts');

// Assuntos que usam o material de outro arquivo (além do próprio <id>.md).
const MATERIAL_EXTRA = {
  'lp-verbos': ['lp-verbos'],
  'lp-verbos-1conj': ['lp-verbos'],
  'lp-verbos-2conj': ['lp-verbos', 'lp-verbo-por'],
  'lp-verbos-3conj': ['lp-verbos'],
  'lp-verbo-por': ['lp-verbos'],
  'lp-verbos-auxiliares': ['lp-verbos'],
};

// Recado extra para o Gemini em assuntos que precisam de um foco claro.
const FOCO = {
  'lp-verbos-1conj': 'Use verbos regulares terminados em -AR (cantar, falar, andar, cortar, desenhar). Mostre a conjugação nos modos indicativo, subjuntivo e imperativo e nas formas nominais, destacando as terminações.',
  'lp-verbos-2conj': 'Use verbos regulares terminados em -ER (vender, comer, correr, escrever). Mostre os modos indicativo, subjuntivo, imperativo e as formas nominais. Lembre que o verbo pôr também é da 2ª conjugação (tem assunto próprio).',
  'lp-verbos-3conj': 'Use verbos regulares terminados em -IR (partir, dividir, abrir, dormir). Mostre os modos indicativo, subjuntivo, imperativo e as formas nominais.',
  'lp-verbos': 'Conceito de verbo (ação, estado, fenômeno da natureza), as três conjugações, tempos (presente, pretérito, futuro), pessoa e número, os três modos e as formas nominais, em visão geral.',
  'ci-animais-grupos': 'Abertura do capítulo: o que é animal, hábitat (terrestres, aquáticos, anfíbios), locomoção, comunicação, ovíparos e vivíparos, invertebrados × vertebrados e Zoologia.',
};

// Assuntos de leitura do Saeb: levam as regras de roteiros/regras-leitura-saeb.md e um foco por descritor.
const FOCO_LEITURA = {
  'lp-saeb-d1-localizar': 'Descritor D1: localizar informações explícitas (quem, o quê, onde, quando), escritas no texto. Os distratores usam outros dados do próprio texto.',
  'lp-saeb-d3-sentido': 'Descritor D3: inferir o sentido de uma palavra ou expressão pelo contexto. Os distratores são outros sentidos possíveis da palavra fora daquele texto.',
  'lp-saeb-d4-implicita': 'Descritor D4: inferir uma informação implícita (o que dá para concluir por pistas, sem estar escrito). Os distratores são conclusões apressadas ou frases copiadas do texto que não respondem.',
  'lp-saeb-d6-tema': 'Descritor D6: identificar o tema (o assunto principal do texto todo). Os distratores são detalhes do texto ou temas amplos demais.',
  'lp-saeb-d7-enredo': 'Descritor D7: identificar o conflito gerador (o problema que faz a história andar) e os elementos da narrativa: personagens, narrador, tempo, lugar, resolução. Aqui, use só textos narrativos (conto, fábula, lenda, crônica, relato de aventura), sem a regra de no máximo 4 por gênero. Pelo menos 8 questões são sobre o conflito. Os distratores são fatos da história que acontecem antes ou depois do conflito, ou personagens e lugares secundários.',
  'lp-saeb-d8-causa': 'Descritor D8: estabelecer relação de causa e consequência entre fatos do texto (o que provocou o quê). Metade das questões pergunta a causa, e a outra metade, a consequência. Em várias delas, a relação aparece sem a palavra "porque". Os distratores trocam a causa pela consequência ou usam outro fato do texto que não provocou aquele.',
  'lp-saeb-d9-finalidade': 'Descritor D9: identificar a finalidade de textos de gêneros diferentes (informar, convidar, avisar, ensinar a fazer, convencer, divertir, contar uma história). Use pelo menos 8 gêneros. Não diga o nome do gênero nem a finalidade no texto ou no enunciado. Os distratores são finalidades de outros gêneros ligadas ao mesmo assunto do texto.',
  'lp-saeb-d11-fato-opiniao': 'Descritor D11: distinguir um fato (dá para conferir) da opinião sobre esse fato (o que alguém acha ou sente). Use notícias, resenhas, comentários, cartas de leitor e relatos que misturem os dois. As alternativas são trechos do próprio texto: se a pergunta pede a opinião, as erradas são fatos do texto, e vice-versa. Não use opinião disfarçada que gere dúvida nem temas de política ou religião.',
  'lp-saeb-d12-conectivos': 'Descritor D12: reconhecer a relação marcada por conjunções e advérbios do texto (mas, porque, quando, se, para que, então, também, ontem, ali, talvez): oposição, causa, tempo, condição, finalidade, conclusão, soma, lugar, dúvida. Cite no enunciado o trecho do texto com a palavra em destaque entre aspas. Pergunte a ideia que a palavra indica, sem cobrar nomes de classificação gramatical. No máximo 4 questões sobre causa, que tem assunto próprio.',
  'lp-saeb-d13-humor': 'Descritor D13: identificar o que provoca humor ou ironia no texto (duplo sentido, surpresa no final, exagero, mal-entendido, dizer o contrário do que se pensa). Use piadas, anedotas, tirinhas contadas em diálogo, crônicas e poemas divertidos, todos inéditos. Pelo menos 6 questões são de ironia. O humor nunca zomba de aparência, origem, deficiência ou família de ninguém. Os distratores são partes verdadeiras do texto que não causam a graça.',
  'lp-saeb-d14-pontuacao': 'Descritor D14: identificar o efeito de sentido da pontuação e de outras notações no texto (reticências, exclamação, interrogação, aspas, parênteses, travessão, dois-pontos, LETRAS MAIÚSCULAS, letras repetidas como em "looongo"). Cite o trecho no enunciado e pergunte o que o sinal mostra ali (dúvida, surpresa, pausa, fala, explicação), nunca a regra gramatical. Os distratores são efeitos que o mesmo sinal pode ter em outros textos.',
  'lp-saeb-d15-comparar': 'Descritor D15: comparar dois textos curtos sobre o mesmo tema e perceber como cada um trata a informação (o que os dois dizem, o que só um diz, a finalidade e o público de cada um, qual é mais confiável e por quê). Em TODA questão o campo `texto` traz os dois textos, com as linhas "Texto 1" e "Texto 2" antes de cada um, com 30 a 70 palavras cada (vale no lugar do limite de 40 a 120). A resposta depende de ler os dois. Os distratores trocam um texto pelo outro ou valem só para um deles.',
  'lp-saeb-d5-imagem': 'Descritor D5: interpretar texto com ajuda de imagem. Use figuras dos tipos `quadrinhos` (pelo menos 12 questões) e `cartaz`. A figura fica no lugar do texto de leitura: o campo `texto` é opcional neste assunto, e o limite de 4 questões por gênero não vale aqui (isto manda mais que as regras de leitura abaixo). Onde as regras dizem "ler o texto", entenda "ler a figura". A resposta depende de juntar as palavras com os emojis, o balão, as LETRAS MAIÚSCULAS ou a ordem dos quadros. Os distratores leem só a fala ou só a imagem.',
};
Object.entries(FOCO_LEITURA).forEach(([id, f]) => { FOCO[id] = `assunto de LEITURA (modelo Saeb). ${f} Os cartões ensinam a estratégia de leitura, com exemplos curtos.`; });
const REGRAS_LEITURA = join(RAIZ, 'roteiros', 'regras-leitura-saeb.md');

// Assuntos de Matemática com figura desenhada pelo app ("figura": true em materias.json; regras em roteiros/regras-figuras.md).
Object.assign(FOCO, {
  'ma-saeb-d1-mapas': 'Localizar lugares e seguir caminhos em mapas. Use só figuras do tipo `mapa`: em que quadrado fica um lugar, qual lugar está ao norte, ao sul, a leste ou a oeste de outro, quantos quadrados andar, para que lado virar. Metade das questões é de localização, e a outra metade, de caminho.',
  'ma-saeb-d2-solidos': 'Comparar sólidos (poliedros e corpos redondos) e ligar cada um à sua planificação. Use só figuras do tipo `formas`, com sólidos e planificações: contar faces, vértices e arestas, ver quais rolam, descobrir que sólido se monta.',
  'ma-saeb-d3-poligonos': 'Comparar polígonos. Use só figuras do tipo `formas`, com formas planas. Metade das questões trata do número de lados e dos ângulos (retos, menores e maiores que o reto). A outra metade trata de quadriláteros e de lados paralelos e perpendiculares; nessas, use no enunciado a palavra "quadrilátero", "paralelos" ou "perpendiculares".',
  'ma-saeb-d5-ampliar': 'Perceber o que muda e o que não muda quando uma figura é ampliada ou reduzida. Use só figuras do tipo `malha`, com a figura original e a ampliada ou reduzida (ou uma só, para imaginar a outra). Compare lados, perímetro, área e ângulos. Erro típico: achar que, se os lados dobram, a área também só dobra.',
  'ma-saeb-d14-reta': 'Localizar números na reta. Use só figuras do tipo `reta`. Metade das questões usa números naturais (habilidade EF05MA01), com passos de 1, 2, 5, 10, 50, 100 e 1000. A outra metade usa decimais (habilidade EF05MA02), com passos de 0.1, 0.2, 0.25, 0.5 e 0.01. Nas alternativas, escreva os decimais com vírgula.',
  'ma-saeb-d28-graficos': 'Ler e comparar dados. Use figuras do tipo `tabela` em 10 questões e do tipo `grafico` nas outras 10. Pergunte o maior, o menor, a diferença, o total e o que se pode concluir, com temas da escola, de saúde, trânsito e natureza.',
});
// Assuntos de Matemática do Saeb só com texto (sem figura): um descritor em cada um.
const SEM_FIGURA = 'As questões são só com texto: não use figura nem diga "observe a imagem". Não escreva "Saeb" nem "descritor" nos textos.';
Object.entries({
  'ma-saeb-d6-estimar': 'Estimar medidas de comprimento, massa, capacidade e tempo, sem fazer conta exata. Pergunte a medida mais provável de algo conhecido (a altura de uma porta, a massa de um gato, a água de um copo), a unidade mais adequada (mm, cm, m, km, g, kg, mL, L, minutos, horas) e estimativas com medidas não convencionais (palmos, passos, copos), dizendo no enunciado quanto vale cada uma. As erradas ficam bem longe do valor real, para não haver dúvida. Erro típico: acertar o número e errar a unidade.',
  'ma-saeb-d10-trocas': 'Trocar cédulas e moedas por outras de mesmo valor. Use só as que circulam: cédulas de 2, 5, 10, 20, 50, 100 e 200 reais e moedas de 5, 10, 25 e 50 centavos e de 1 real. Pergunte quantas cédulas ou moedas são precisas para trocar um valor, que grupo vale o mesmo que outro e qual é o menor número de cédulas. Não peça troco de compras, que tem assunto próprio. Diga sempre que cédulas ou moedas podem ser usadas, para haver uma só resposta. Erro típico: contar as cédulas em vez de somar os valores.',
  'ma-saeb-d13-ordens': 'Entender o sistema decimal com números até 999.999: ordens e classes, agrupamentos e trocas de 10 em 10 (10 unidades = 1 dezena, 10 dezenas = 1 centena), valor do algarismo conforme a posição e o papel do zero. Pergunte quanto vale um algarismo em um número, quantas dezenas ou centenas inteiras há nele e o que muda quando dois algarismos trocam de lugar. Não peça a decomposição completa, que tem assunto próprio. Diferencie sempre "o algarismo das dezenas" de "quantas dezenas há no número". Erro típico: confundir os dois.',
  'ma-saeb-d15-decompor': 'Decompor e compor números naturais até 999.999 pelas ordens, de dois jeitos: com o nome das ordens (3 centenas, 4 dezenas e 5 unidades) e com adição de valores (300 + 40 + 5). Inclua números com zero no meio (4.075) e ordens fora da sequência (5 unidades + 2 milhares). Não use multiplicações (3 × 100), que têm assunto próprio. Erro típico: esquecer o zero da ordem vazia.',
  'ma-saeb-d16-multiplicar': 'Compor e decompor números naturais até 999.999 na forma polinomial, isto é, com multiplicações por 1, 10, 100, 1.000, 10.000 e 100.000: 3.482 = 3 × 1.000 + 4 × 100 + 8 × 10 + 2 × 1. Toda questão tem essa escrita com multiplicações, no enunciado ou nas alternativas. Explique com palavras simples, sem usar o termo "polinomial" com as alunas. Inclua números com zero no meio e parcelas fora da ordem. Erros típicos: trocar o multiplicador (4 × 10 em vez de 4 × 100) e esquecer a ordem vazia.',
  'ma-saeb-d23-precos': 'Resolver problemas com preços escritos na forma decimal (R$ 4,75): total de uma compra, troco, quanto falta, diferença entre dois preços e que cédulas e moedas formam um preço. Escreva os valores sempre com R$ e duas casas depois da vírgula, com preços possíveis de pagar com moedas de 5 centavos ou mais. Use só adição e subtração. Erros típicos: ler R$ 3,05 como 3 reais e 50 centavos e esquecer o "vai 1" dos centavos.',
  'ma-saeb-d25-decimais': 'Resolver problemas de adição e subtração com números decimais em situações de juntar, acrescentar, retirar, comparar e completar. Use medidas (metros, quilos, litros, quilômetros), alturas, saltos e notas; não use dinheiro, que tem assunto próprio. Use uma, duas ou três casas decimais, com vírgula, e em metade das questões números com quantidades diferentes de casas (2,5 + 1,25). Erros típicos: alinhar pela direita em vez de alinhar as vírgulas e somar quando era para comparar.',
}).forEach(([id, f]) => { FOCO[id] = `${f} ${SEM_FIGURA}`; });
const REGRAS_FIGURA = join(RAIZ, 'roteiros', 'regras-figuras.md');

const habilidades = lerJson(join(CONTEUDO, 'habilidades.json'));

function materialDe(id) {
  const ids = [...new Set([id, ...(MATERIAL_EXTRA[id] || [])])];
  const partes = ids.map((x) => join(MATERIAL, `${x}.md`)).filter(existsSync)
    .map((p) => readFileSync(p, 'utf8').split('\n').filter((l) => !/^Reaproveitar:/.test(l)).join('\n').trim()); // notas internas não vão ao Gemini
  return partes.length ? partes.join('\n\n') : 'Não há material de sala transcrito para este assunto. Siga a BNCC e o nível do 5º ano.';
}

export function montarPrompt(id) {
  const m = materias().find((x) => x.assuntos.some((a) => a.id === id));
  if (!m) throw new Error(`Assunto "${id}" não está em materias.json`);
  const a = m.assuntos.find((x) => x.id === id);
  const roteiro = readFileSync(join(RAIZ, 'roteiros', 'conteudo-gemini.md'), 'utf8');
  const inicio = roteiro.indexOf('## INÍCIO DO PROMPT');
  const fim = roteiro.indexOf('## FIM DO PROMPT');
  let corpo = roteiro.slice(roteiro.indexOf('\n', inicio) + 1, fim).trim();
  const habs = a.habilidades.map((c) => `- ${c}: ${habilidades[c] || '(texto não encontrado)'}`).join('\n');
  const foco = FOCO[id] ? `\n\n**Foco deste assunto**: ${FOCO[id]}` : '';
  corpo = corpo
    .replace('{{TITULO}}', `${a.titulo}${a.prova === false ? ' (assunto extra, não é da prova)' : ''}`)
    .replace('{{ID}}', id)
    .replace('{{MATERIA}}', m.id)
    .replace('{{HABILIDADES}}', habs + foco)
    .replace('{{MATERIAL}}', materialDe(id));
  // As regras de leitura e de figura entram antes do formato da resposta (no lote, aparecem uma vez só).
  for (const regras of [FOCO_LEITURA[id] && REGRAS_LEITURA, a.figura && REGRAS_FIGURA].filter(Boolean)) {
    corpo = corpo.replace('### Formato da resposta', () => `${readFileSync(regras, 'utf8').trim()}\n\n### Formato da resposta`);
  }
  return `${corpo}\n`;
}

function gravar(id) {
  mkdirSync(PROMPTS, { recursive: true });
  writeFileSync(join(PROMPTS, `${id}.md`), montarPrompt(id));
  return `roteiros/prompts/${id}.md`;
}

if (process.argv[1]?.endsWith('prompt-gemini.js')) {
  const arg = process.argv[2];
  if (!arg) { console.log('Uso: node ferramentas/prompt-gemini.js <id> | --todos | --lote [id1,id2,id3] | --mais id1[,id2]'); process.exit(1); }
  if (arg === '--mais') {
    const ids = (process.argv[3] || '').split(',').map((x) => x.trim()).filter(Boolean);
    if (!ids.length) { console.log('Uso: node ferramentas/prompt-gemini.js --mais id1[,id2]'); process.exit(1); }
    mkdirSync(PROMPTS, { recursive: true });
    ids.forEach((id) => { writeFileSync(caminhoMais(id), montarPromptMais(id, montarPrompt)); console.log(`OK: roteiros/prompts/${id}-mais.md`); });
    process.exit(0);
  }
  if (arg === '--lote') {
    const ids = process.argv[3] ? process.argv[3].split(',').map((x) => x.trim()).filter(Boolean) : proximosSemConteudo(3);
    if (!ids.length) { console.log('Todos os assuntos de materias.json já têm conteúdo: nenhum lote a gerar.'); process.exit(0); }
    console.log(`OK: ${gravarLote(ids, montarPrompt)} (${ids.join(', ')})`);
    process.exit(0);
  }
  const ids = arg === '--todos'
    ? materias().flatMap((m) => m.assuntos.map((a) => a.id)).filter((id) => !acharAssunto(id))
    : [arg];
  ids.forEach((id) => console.log(`OK: ${gravar(id)}`));
  console.log(`${ids.length} prompt(s) gerado(s).`);
}
