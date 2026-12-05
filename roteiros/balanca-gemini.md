# Prompt de código para o Gemini: redesenhar a balança do Laboratório de medidas

```
## Papel
Você é um programador sênior de PWA em HTML, CSS e JavaScript puro (módulos ES), sem build, sem framework e sem servidor, e também um bom ilustrador de SVG. Projeto: "Estude com a Clau" (alunas do 5º ano, PT-BR, tom leve, mascote Clau, uma corujinha).

## Tarefa
Redesenhar, em SVG, a BALANÇA DE PRATOS do jogo "Laboratório de medidas" (Matemática, habilidade BNCC EF05MA19). O desenho atual ficou feio. Quero uma balança bonita, clara e "de verdade", no estilo de livro didático infantil: traço limpo, cantos arredondados, cores suaves, fácil de entender no celular (tela de 390 px de largura).

Como o jogo funciona (NÃO mudar a regra, só o desenho):
- No prato da ESQUERDA fica o produto (um emoji: carne, arroz, bananas...).
- No prato da DIREITA a aluna põe pesos de 1 kg, 500 g, 200 g e 100 g (até 12 pesos). Os pesos devem aparecer EMPILHADOS em cima do prato, cada um com o rótulo legível ("1 kg", "500 g", "200 g", "100 g"); o peso maior é visivelmente maior.
- Tocar num peso do prato tira esse peso.
- Enquanto a aluna joga, a balança fica RETA (inclinar = 0). Só depois de conferir ela inclina: inclinar = 8 (prato da direita desce: pesos demais) ou -8 (prato da esquerda desce: faltam pesos). Ao inclinar, o braço gira no pino central e cada prato sobe/desce junto com a ponta do braço (os fios continuam presos na ponta).
- O desenho NÃO pode escrever o total de gramas (a aluna precisa calcular).

## O que entregar
1) `app-aluna/js/telas/medidas-balanca.js` com:
   export function balanca(pesos = [], emoji = '🛍️', inclinar = 0) → devolve uma STRING com o <svg> completo.
   - pesos: lista de números em gramas, já em ordem do maior para o menor (ex.: [1000, 1000, 500, 200]).
   - O <svg> deve ter: class="med-svg med-balanca", role="img", aria-label="Balança de pratos" e um viewBox (sugestão: largura 360).
   - CADA peso do prato é um <g> com: class="med-peso-svg", data-k="<posição do peso na lista pesos>", tabindex="0", role="button", aria-label="Tirar 500 g" (com o rótulo do peso). O jogo usa o data-k para saber qual tirar — isto é obrigatório.
   - Com 12 pesos de 100 g, ou com 3 kg + 500 g + 200 g + 200 g, tudo tem de caber no desenho (nada cortado, nada saindo do prato).
   - Sem bibliotecas, sem imagens externas, sem <script>, sem cores fixas no SVG: use só CLASSES (as cores vêm do CSS abaixo).
2) `app-aluna/css/medidas-balanca.css` com as classes usadas pelo SVG. **Toda cor por variável CSS** (o app tem tema claro e escuro). Pode reutilizar as variáveis que já existem (lista abaixo). Se precisar de cor nova, crie uma variável `--med-...` e me diga o valor do tema claro E do tema escuro no resumo.

## Regras do projeto
- Nomes de arquivos, variáveis e comentários em português.
- Nenhum arquivo acima de 200 linhas; uma responsabilidade por arquivo.
- Nada de dados pessoais.

## Contexto: variáveis de cor que já existem (tema claro)
--matematica: #2f80d1;
--papel: #ffffff;
--erro: #d9534f;
--med-corpo: #fdf3d8;          /* Laboratório de medidas */
--med-traco: #3a3a4a;
--med-agua: #7cc3ee;
--med-termo: #e0473f;
--med-prato: #e6e9f0;
--med-peso: #c9ced9;
--med-peso-texto: #2a2a3a;
--fonte: "Nunito", "Baloo 2", ui-rounded, "Segoe UI", system-ui, -apple-system, Roboto, sans-serif;

## Contexto: o desenho atual (para você ver a "interface"; pode reescrever do zero)
// Balança de pratos: produto no prato da esquerda, pesos (empilhados) no da direita.
// Só inclina depois de conferir (antes, ficaria fácil tentar até acertar). Tocar num peso do prato tira.
const TAM_PESO = { 1000: [40, 32], 500: [38, 28], 200: [36, 25], 100: [34, 23] };
const rotuloPeso = (g) => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);
function pesosNoPrato(pesos, cx) {
  const linhas = [[]];
  let largura = 0;
  pesos.forEach((g, k) => {
    const w = TAM_PESO[g][0];
    if (largura + w > 124 && linhas.at(-1).length) { linhas.push([]); largura = 0; }
    linhas.at(-1).push({ g, k, w, h: TAM_PESO[g][1] });
    largura += w + 3;
  });
  let base = 178;
  return linhas.map((linha) => {
    const total = linha.reduce((a, p) => a + p.w + 3, -3);
    let x = cx - total / 2;
    const alto = Math.max(0, ...linha.map((p) => p.h));
    const html = linha.map(({ g, k, w, h }) => {
      const y = base - h;
      const peca = `<g class="med-peso-svg" data-k="${k}" tabindex="0" role="button" aria-label="Tirar ${rotuloPeso(g)}">
        <rect class="med-peso-alca" x="${x + w / 2 - 5}" y="${y}" width="10" height="6" rx="3"/>
        <path class="med-peso-corpo" d="M${x + 1} ${base} L${x + w - 1} ${base} L${x + w - 5} ${y + 5} L${x + 5} ${y + 5} Z"/>
        <text class="med-peso-texto" x="${x + w / 2}" y="${base - (h - 5) / 2 + 3.5}" text-anchor="middle">${rotuloPeso(g)}</text></g>`;
      x += w + 3;
      return peca;
    }).join('');
    base -= alto + 2;
    return html;
  }).join('');
}

function balanca(pesos = [], emoji = '🛍️', inclinar = 0) {
  const a = Math.max(-8, Math.min(8, inclinar));
  const d = (110 * Math.sin((a * Math.PI) / 180)).toFixed(1);
  const prato = (cx, dy, miolo) => `<g transform="translate(0 ${dy})">
    <path class="med-fio" d="M${cx} 40 L${cx - 56} 180 M${cx} 40 L${cx + 56} 180"/>${miolo}
    <path class="med-prato" d="M${cx - 62} 180 Q${cx} 206 ${cx + 62} 180 Z"/></g>`;
  return svg('0 0 360 232', 'Balança de pratos', `<rect class="med-corpo" x="130" y="214" width="100" height="14" rx="6"/>
    <rect class="med-coluna" x="174" y="40" width="12" height="176" rx="4"/>
    <g transform="rotate(${a} 180 40)"><line class="med-braco" x1="70" y1="40" x2="290" y2="40"/>
      <path class="med-fiel" d="M176 40 L180 6 L184 40 Z"/></g><circle class="med-centro" cx="180" cy="40" r="7"/>
    ${prato(70, -d, `<text x="70" y="176" font-size="46" text-anchor="middle">${emoji}</text>`)}
    ${prato(290, d, pesosNoPrato(pesos, 290))}`, 'med-balanca');
}

CSS atual dessas classes:
.med-balanca { max-width: 360px; }
.med-corpo { fill: var(--med-corpo); stroke: var(--med-traco); stroke-width: 2; }
.med-centro { fill: var(--med-traco); }
.med-braco { stroke: var(--med-traco); stroke-width: 5; stroke-linecap: round; }
.med-prato { fill: var(--med-prato); stroke: var(--med-traco); stroke-width: 2.5; stroke-linejoin: round; }
.med-coluna { fill: var(--med-prato); stroke: var(--med-traco); stroke-width: 2; }
.med-fio { fill: none; stroke: var(--med-traco); stroke-width: 1.5; }
.med-fiel { fill: var(--erro); }
.med-peso-svg { cursor: pointer; }
.med-peso-corpo, .med-peso-alca { fill: var(--med-peso); stroke: var(--med-traco); stroke-width: 1.5; }
.med-peso-texto { fill: var(--med-peso-texto); font: 800 11px var(--fonte); pointer-events: none; }
.med-peso-svg:focus-visible .med-peso-corpo { stroke: var(--matematica); stroke-width: 3; }

## ENTREGA — OBRIGATÓRIO
- Não cole o código no chat. Crie os 2 arquivos para download, num único `.zip` com as pastas (`app-aluna/js/telas/medidas-balanca.js` e `app-aluna/css/medidas-balanca.css`).
- No chat, escreva só um resumo de 3 a 5 linhas: o que mudou, as variáveis novas (valor claro e escuro) e o que testar.
```
