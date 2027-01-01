// Reforço de 2º e 3º ano, etapa 2: pedidos ao Gemini ("porquê" das erradas e textos de estudo) e encaixe da resposta.
// O Gemini devolve cada "porquê" junto do texto da errada; assim o motor percebe ordem trocada ou alternativa mudada.
import { validarAssunto } from './regras.js';
import { lerResposta } from './blocos.js';

const TEXTOS = ['clau', 'objetivos', 'cartoes', 'fiqueDeOlho', 'palavrasChave', 'resumao'];
const curto = (id) => id.split('-').at(-1);

export function pacotes(assuntos, tamanho) {
  const l = [];
  for (let i = 0; i < assuntos.length; i += tamanho) l.push(assuntos.slice(i, i + tamanho));
  return l;
}
export const arquivoResposta = (n) => `resposta-reforco-${n}.txt`;

function questao(q) {
  const [certa, ...erradas] = q.alternativas;
  return `**${curto(q.id)}**${q.texto ? ` Texto: «${q.texto}»` : ''} ${q.enunciado}\n- Certa: ${certa}\n- Erradas: ${erradas.map((e) => JSON.stringify(e)).join(' · ')}\n- Explicação que já existe: ${q.explicacao}`;
}

function secao(a, tema) {
  return `## ASSUNTO \`${a.id}\`: ${a.titulo}

- **Habilidade da BNCC**: ${tema.hab} — ${tema.bncc}
- **O que os cartões ensinam**: ${tema.ensinar}.
- **Erros comuns neste assunto**: ${tema.erros}.

### As ${a.questoes.length} questões

${a.questoes.map(questao).join('\n\n')}`;
}

export function montarPedido(lote, ficha, n, total) {
  const temas = lote.map((a) => ficha.temas.find((t) => t.hab === a.habilidades[0]));
  const q = lote[0].questoes[0];
  const exemplo = { id: lote[0].id, clau: '…', objetivos: ['Vou aprender a …'], cartoes: [{ titulo: '…', texto: '…', exemplo: '…' }], fiqueDeOlho: ['…'], palavrasChave: [{ termo: '…', significado: '…' }], resumao: ['…'], porques: { [curto(q.id)]: Object.fromEntries(q.alternativas.slice(1).map((e) => [e, '…'])) } };
  const frases = lote.reduce((s, a) => s + a.questoes.reduce((t, x) => t + x.alternativas.length - 1, 0), 0);
  return `# Pacote ${n} de ${total} do reforço: ${lote.map((a) => a.titulo).join(' · ')}

Você é professor dos anos iniciais e autor de material didático alinhado à **BNCC**. O aplicativo **Estude com a Clau** tem uma trilha de reforço para alunas do 5º ano que precisam retomar uma ideia mais simples. As questões já estão prontas. Você vai escrever, para ${lote.length === 1 ? 'o assunto' : `cada um dos ${lote.length} assuntos`} abaixo:

1. **os textos de estudo** (o que a aluna lê antes de treinar);
2. **o "porquê" de cada alternativa errada** (${frases} frases neste pacote).

## Para quem você escreve
- Meninas de **10 e 11 anos**. A matéria é simples, mas elas não são crianças pequenas: não use diminutivos nem tom infantil.
- **Nunca diga** que o assunto é fácil, de 2º ou 3º ano, de reforço ou que ela já devia saber.
- Frases curtas, voz ativa, palavras do dia a dia. Explique cada termo técnico na primeira vez.
- Tom calmo e animador. Nada de bronca, marcas, religião, política, violência ou dados de pessoas reais.

## Textos de estudo
- \`clau\`: 1 frase em primeira pessoa da Clau, a corujinha do aplicativo (até 25 palavras).
- \`objetivos\`: 2 ou 3 frases que começam com "Vou aprender a…".
- \`cartoes\`: **4 ou 5 cartões**, do mais simples ao mais difícil, que ensinem o que está em "O que os cartões ensinam". Cada um tem \`titulo\`, \`texto\` (2 a 4 frases curtas) e \`exemplo\` (um exemplo resolvido, passo a passo quando houver conta).
- \`fiqueDeOlho\`: 2 a 4 alertas, tirados dos erros comuns.
- \`palavrasChave\`: 3 a 5 termos, com significado em uma frase.
- \`resumao\`: 4 a 6 frases curtas.
- **Não repita nos exemplos as contas, os textos nem as frases das questões abaixo**: o cartão não pode entregar a resposta.
- \`**palavra**\` deixa em negrito; use no termo principal de cada cartão. Sem HTML, sem emojis, sem listas.

## Porquês das erradas
- Uma frase para **cada** alternativa errada, com **até 25 palavras**: diz qual foi o engano e dá uma dica de como acertar.
- Seja **específico da questão**: cite o número, a palavra ou a parte do texto. Não escreva "está errado porque não é a resposta certa" nem repita a mesma frase em várias questões.
- Em conta, descubra de onde veio o número errado (somou em vez de tirar, parou na primeira conta, esqueceu os soltos). Se não houver um caminho claro, **não invente**: mostre como conferir ("7 × 8 é 56; 54 é 6 × 9").
- Faça a conta antes de escrever. Nunca chame de certa uma alternativa errada.
- Não copie a explicação que já existe; ela aparece logo depois, na mesma tela.
- Use os sinais ×, ÷ e − nas contas.

## Formato da resposta
Um bloco JSON válido **por assunto**, sem comentários e sem nada entre eles:

\`\`\`json
${JSON.stringify(exemplo, null, 2)}
\`\`\`

- Em \`porques\`, use o número da questão (\`q01\`, \`q02\`…). Dentro dela, **copie cada alternativa errada exatamente como está** (com ponto, acento e maiúscula) e escreva o porquê ao lado.
- Se precisar de aspas dentro de uma frase, use aspas simples.
- Não mude perguntas, alternativas nem explicações. Se achar erro em alguma questão, faça o porquê assim mesmo e avise o professor **fora** do arquivo.
- Entregue dentro de um arquivo de texto para baixar: \`${arquivoResposta(n)}\`.

---

${lote.map((a, i) => secao(a, temas[i])).join('\n\n---\n\n')}

---

## Antes de entregar, confira
1. ${lote.length === 1 ? 'Um bloco JSON válido' : `${lote.length} blocos JSON válidos, um por assunto`}, com o \`id\` certo.
2. Todas as questões estão em \`porques\`, de \`q01\` a \`q${lote[0].questoes.length}\`, sem pular nenhuma e sem "continua".
3. Cada questão tem todas as erradas, copiadas sem mudar nada, e a certa não aparece.
4. As contas dos porquês e dos exemplos estão corretas.
5. Nenhum exemplo dos cartões repete uma conta, um texto ou uma frase das questões.
`;
}

const chave = (t) => String(t).normalize('NFC').replace(/[“”"'‘’`]/g, '').replace(/[-–—−]/g, '-').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim().toLowerCase().replace(/\.$/, '');

// Encaixa os textos e os porquês de um assunto. Devolve { novo, erros }; não mexe no original.
export function encaixar(original, r) {
  const novo = structuredClone(original);
  const erros = [];
  for (const c of TEXTOS) if (r[c] !== undefined) novo[c] = r[c];
  const porques = r.porques || {};
  const ids = new Set(novo.questoes.map((q) => curto(q.id)));
  Object.keys(porques).filter((k) => !ids.has(curto(k))).forEach((k) => erros.push(`${original.id}: questão "${k}" não existe`));
  for (const q of novo.questoes) {
    const dados = porques[curto(q.id)] || porques[q.id];
    if (!dados) { erros.push(`${q.id}: faltou o porquê`); continue; }
    const achados = new Map(Object.entries(dados).map(([k, v]) => [chave(k), v]));
    q.porque = q.alternativas.slice(1).map((e) => {
      const v = achados.get(chave(e));
      if (typeof v !== 'string' || !v.trim()) { erros.push(`${q.id}: sem porquê para "${e}"`); return ''; }
      return v.trim();
    });
  }
  return { novo, erros: erros.length ? erros : validarAssunto(novo, [{ id: novo.materia, assuntos: [{ id: novo.id }] }]) };
}

// Lê a resposta inteira (um ou mais assuntos): { prontos: [assunto], erros, correcoes }.
export function lerPacote(txt, buscar) {
  const { assuntos, falhas, cortado, correcoes } = lerResposta(txt, (a) => Boolean(a.porques));
  const erros = [...falhas, ...(cortado ? ['a resposta foi cortada no meio: peça ao Gemini para continuar'] : [])];
  const prontos = [];
  for (const r of assuntos) {
    const original = buscar(r.id);
    if (!original) { erros.push(`${r.id}: esse assunto não é do reforço`); continue; }
    const x = encaixar(original, r);
    if (x.erros.length) erros.push(...x.erros); else prontos.push(x.novo);
  }
  if (!assuntos.length && !erros.length) erros.push('não achei nenhum bloco com "porques" nesse arquivo');
  return { prontos, erros, correcoes };
}

// Relatório para o dono ler: textos de estudo e porquês de cada assunto já completo.
export function leitura(assuntos) {
  const l = ['# Reforço: textos e porquês para revisar (gerado por ferramentas/reforco.js --leitura; não editar)', ''];
  for (const a of assuntos) {
    l.push(`## ${a.titulo} (${a.id}) · ${a.revisada ? '✅ aprovado' : '🔎 aguardando aprovação'}`, '', `> Clau: ${a.clau}`, '', ...a.objetivos.map((x) => `- ${x}`), '', '### Cartões');
    a.cartoes.forEach((c, i) => l.push(`${i + 1}. **${c.titulo}**: ${c.texto}\n   - Exemplo: ${c.exemplo}`));
    l.push('', '### Fique de olho', ...a.fiqueDeOlho.map((x) => `- ${x}`), '', '### Palavras-chave', ...a.palavrasChave.map((p) => `- **${p.termo}**: ${p.significado}`),
      '', '### Resumão', ...a.resumao.map((x) => `- ${x}`), '', '### Questões');
    for (const q of a.questoes) {
      l.push('', `**${curto(q.id)}** (nível ${q.nivel}) ${q.texto ? `«${q.texto}» ` : ''}${q.enunciado}`, `- ✅ ${q.alternativas[0]} — ${q.explicacao}`,
        ...q.porque.map((p, i) => `- ◻️ ${q.alternativas[i + 1]} — _${p}_`));
    }
    l.push('');
  }
  return l.join('\n');
}
