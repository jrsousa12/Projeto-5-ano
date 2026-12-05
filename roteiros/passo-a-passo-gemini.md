# Prompt de CÓDIGO para o Gemini — "Passo a passo com a Clau" (contas animadas)

> Gerado pelo Claude em 05/12/2026 (modelo: `roteiros/codigo-gemini.md`). O dono cola tudo abaixo da linha no Gemini.

---

## Papel
Você é um programador sênior de PWA em HTML, CSS e JavaScript puro (módulos ES), sem build, sem framework e sem servidor. Projeto: "Estude com a Clau" (alunas do 5º ano, PT-BR, tom leve e encorajador, mascote Clau, a corujinha 🦉). O app roda em tablet e celular.

## Tarefa
Criar o jogo **"Passo a passo com a Clau"**: a aluna **resolve a conta junto com a Clau, uma etapa de cada vez**. A cada etapa certa, a **animação avança** (o algarismo desce para o resultado, o "vai um" sobe para a coluna seguinte, a dezena emprestada é riscada e reescrita, as partes da fração se juntam, a grade da porcentagem é pintada). Se errar a etapa, a Clau dá uma **dica** e ela tenta de novo (a etapa só avança com a resposta certa).

Rotas: `#passoapasso` (menu com 6 botões) e `#passoapasso/<tipo>`, com `<tipo>` = `soma`, `subtracao`, `multiplicacao`, `divisao`, `fracoes`, `porcentagem`. Cada jogo tem **4 rodadas** (4 contas sorteadas). A rodada vale ponto se **todas as etapas** saírem certas na 1ª tentativa.

### Como cada tipo funciona (método usado em sala, livro do 5º ano)
Resposta de cada etapa: **4 botões de opção** (nada de teclado), embaralhados, com os **erros típicos** como distratores. Os números sempre inteiros e sem negativos.

1. **soma** (EF05MA07): 2 parcelas de 3 a 5 algarismos, com pelo menos um "vai um". Conta armada em colunas com cabeçalho **UM · C · D · U** (DM quando precisar). Uma etapa por coluna, da direita para a esquerda: "Quanto dá a coluna das **dezenas**? 6 + 7 + 1 (que veio)". Se der 10 ou mais, a Clau explica: "13 dezenas = 1 centena e 3 dezenas: escreve **3** e **vai 1**", e a animação mostra o 3 descendo e o 1 subindo para a coluna das centenas. Distratores: esquecer o "vai um" que veio, escrever o número inteiro (13), errar por 1. Termos no fim: **parcelas** e **soma ou total**.
2. **subtracao** (EF05MA07): minuendo de 3 a 5 algarismos **sem zeros** e subtraendo menor, com pelo menos um empréstimo (nunca empréstimo em cadeia). Em cada coluna em que o de cima é menor: etapa "Dá para tirar 7 de 4?" (botões **Sim** / **Não**); ao acertar "Não", a animação **risca** o algarismo da coluna vizinha, escreve o novo (um a menos) e põe o "1" na frente: "Trocamos 1 centena por 10 dezenas: ficamos com 14". Depois, "14 − 7 = ?". Distrator principal: tirar o menor do maior (7 − 4). Termos: **minuendo, subtraendo, resto ou diferença**.
3. **multiplicacao** (EF05MA08): número de 3 algarismos × número de 1 algarismo (2 a 9). Uma etapa por coluna: "4 × 4 dezenas = 16 dezenas; com o 1 que veio, quantas dezenas?" e o "vai um" (ou vai 2, vai 3…) sobe animado. Distratores: esquecer o que veio, somar em vez de multiplicar, errar a tabuada por um. Termos: **fatores** e **produto**.
4. **divisao** (EF05MA08): **algoritmo usual com a chave**. Dividendo de 3 algarismos, divisor de 2 a 9, pode ter resto; sem zero no meio do quociente. Exemplo do livro: 139 ÷ 4. Etapas: "1 centena dá para dividir por 4?" (Sim/Não; se Não, junta com a próxima ordem: "13 dezenas") → "13 ÷ 4 = ?" (escreve 3 no quociente) → "4 × 3 = ?" (12 aparece embaixo e é subtraído) → "Quanto sobra? 13 − 12 = ?" → animação **baixa o 9** ao lado do resto → "19 ÷ 4 = ?" → "4 × 4 = ?" → "Resto?". Termos no fim: **dividendo, divisor, quociente, resto** e a prova real (34 × 4 + 3 = 139).
5. **fracoes** (EF06MA10 adaptada e EF05MA03): só **mesmo denominador** (adição e subtração) e **fração × número natural** (3 × 2/7 = 6/7). Nada de simplificar, nada de denominadores diferentes, resultado sempre ≤ 1 inteiro. Desenho: **barra dividida em partes iguais** (uma barra por fração). Etapas da adição: "O denominador muda quando somamos?" (Sim/Não) → as partes pintadas da 2ª barra **deslizam** para a 1ª → "Quantas partes pintadas agora? 2 + 3 = ?" → "Qual é a fração do resultado?" (opções como 5/7, 5/14, 6/7, 2/7). Subtração: as partes saem da barra. Multiplicação: a barra é repetida n vezes e as partes se juntam ("3 × 2/7 é somar 2/7 três vezes").
6. **porcentagem** (EF05MA06): só **10%, 25%, 50%, 75% e 100%**, de valores redondos (ex.: 25% de 80; 10% de 350; 75% de 40). Desenho: **grade 10 × 10** (100 quadradinhos). Etapas: "25% são quantos quadradinhos de 100?" (a grade pinta 25, um a um, rápido) → "25% é que parte do todo?" (metade / quarta parte / décima parte / três quartos) → "Quanto é a quarta parte de 80? 80 ÷ 4 = ?" → para 75%, mais uma etapa: "3 quartas partes: 3 × 20 = ?". Distratores: dividir pelo número errado, responder 25 (o próprio número da porcentagem).

Cada item da rodada traz a `habilidade` BNCC (código acima) e, no fim da rodada, a explicação com a conta completa e os termos.

## Arquivos a criar (e só estes)
| Arquivo | O que faz |
|---|---|
| `app-aluna/js/motor/passo-a-passo.js` | `TIPOS_PASSO` (lista dos 6 tipos com `id`, `titulo`, `emoji`, `habilidade`), `RODADAS_PASSO = 4` e `montarRodadaPasso(tipo, aleatorio = Math.random)` → lista de itens; chama os dois arquivos abaixo. Sem DOM. |
| `app-aluna/js/motor/passos-contas.js` | Sorteio + etapas de soma, subtração, multiplicação e divisão. Sem DOM. |
| `app-aluna/js/motor/passos-fracoes.js` | Sorteio + etapas de frações e porcentagem. Sem DOM. |
| `app-aluna/js/telas/passo-a-passo.js` | `telaPassoAPasso(app, tipo)`: menu (sem tipo) ou jogo no molde `jogoPorRodadas` (abaixo). Desenha as etapas, os botões, a dica e chama `responder` no fim da conta. |
| `app-aluna/js/telas/passo-desenhos.js` | Desenhos em HTML/SVG: conta armada (colunas), chave da divisão, barras de fração, grade 10 × 10. Funções puras que devolvem texto HTML e funções que aplicam as classes de animação. |
| `app-aluna/css/passo-a-passo.css` | Estilos e animações (prefixo de classe `pap-`). |
| `tests/passo-a-passo.test.js` | Testes `node:test` dos motores (modelo abaixo). |

**Formato de cada item** (motor): `{ tipo, habilidade, enunciado, conta, passos, explicacao }`, em que `passos` é uma lista de `{ pergunta, certa, opcoes, dica, efeito }`: `opcoes` tem 4 itens (ou 2 para Sim/Não), **sem repetidos** e contendo a `certa`; `efeito` descreve o que a tela anima depois do acerto (ex.: `{ acao: 'escrever', coluna: 2, valor: 3, vaiUm: 1 }`, `{ acao: 'emprestar', coluna: 1 }`, `{ acao: 'baixar', ordem: 2 }`, `{ acao: 'juntar' }`, `{ acao: 'pintar', quantos: 25 }`). Os nomes exatos dos campos do `efeito` ficam a seu critério, mas documente-os num comentário no topo do motor.

## Regras do projeto
- Nomes de arquivos, variáveis, funções e comentários em **português**.
- **Nenhum arquivo acima de 300 linhas** (ideal < 200); uma responsabilidade por arquivo.
- **Não editar nenhum outro arquivo** (rotas em `app.js`, botão na tela da matéria, `<link>` do CSS no `index.html` e lista offline o Claude encaixa).
- Nada de nomes de alunas ou dados pessoais.
- Texto com negrito: use `md()` (de `../util/html.js`, entende `**negrito**`), nunca HTML montado com dado sem escapar.
- **Cores só por variáveis CSS que já existem**: `--matematica --texto --fundo --papel --linha --suave --destaque --ok --ok-fundo --erro --erro-fundo --amarelo --amarelo-claro --amarelo-borda --amarelo-texto --azul-claro --roxo-claro --sombra --raio --fonte`. Nenhuma cor fixa (`#fff`, `red`…): o app tem tema escuro.
- Animações em CSS (`transition`/`@keyframes`), curtas (0,3 s a 0,8 s); com `@media (prefers-reduced-motion: reduce)` elas viram troca instantânea.
- Botões grandes para o dedo (mínimo 48 px de altura); nada pode vazar para o lado numa tela de 390 px de largura (conta armada com 5 colunas tem de caber).
- Acessibilidade: a pergunta da etapa fica numa área `aria-live="polite"`; botões são `<button type="button">`.
- Números com milhar separados por espaço fino, como no livro (13 416).
- Motores **sem `Math.random` direto**: recebem `aleatorio` (função que devolve 0 ≤ x < 1) para os testes serem repetíveis.

## Contexto (trechos dos arquivos do projeto)

**Molde dos jogos por rodadas** — `app-aluna/js/rodada-jogo.js` (já existe; use, não copie):
```js
// O jogo só desenha cada rodada: desenhar(area, item, responder) e chama responder(certa, explicacaoHtml).
export function jogoPorRodadas(app, { id, titulo, cor, voltar, instrucao, itens, desenhar }) { ... }
// Ele cuida de placar, barra de progresso, "Isso mesmo!/Quase!", botão Próxima, recorde (por id), missão do dia e tela final.
```

**Outros módulos que você pode importar** (caminhos a partir de `app-aluna/js/telas/`):
```js
import { disponivel } from '../conteudo.js';          // disponivel('ma-quatro-operacoes') → true se o assunto está no app
import { jogoPorRodadas } from '../rodada-jogo.js';
import { clau, clauFala } from '../clau.js';           // clau('feliz'|'pensando'|'incentivando'|'festa', tamanhoPx) → SVG; clauFala(html, expressao, tamanho) → balão da Clau
import { cabecalho } from '../comum.js';              // cabecalho(titulo, hrefVoltar, cor) → HTML do topo
import { md, esc } from '../util/html.js';            // md('texto com **negrito**') → HTML seguro
import { embaralhar } from '../util/sorteio.js';      // embaralhar(lista, aleatorio) → nova lista embaralhada
import { somAcerto, somErro } from '../sons.js';       // sons curtos (use no acerto/erro de cada etapa)
```

**Exemplo de jogo que já existe** — `app-aluna/js/telas/jogos-matematica.js` (resumo):
```js
export const PRECISA_PIZZA = ['ma-comparar-fracoes', 'ma-operacoes-fracoes'];
export function telaPizza(app) {
  if (!PRECISA_PIZZA.some(disponivel)) { location.hash = '#inicio'; return; }
  jogoPorRodadas(app, {
    id: 'pizza', titulo: '🍕 Pizza das frações', cor: 'var(--matematica)', voltar: '#materia/matematica',
    instrucao: 'Toque nas fatias para pintar a <strong>fração</strong> pedida.',
    itens: montarRodadaPizza(),
    desenhar(area, item, responder) {
      area.innerHTML = `...desenho e botões...`;
      // ... ao terminar: responder(certa, explicacaoHtml);
    },
  });
}
```
No "Passo a passo": `id` do recorde = `passo-<tipo>`; `voltar` = `#passoapasso` no jogo e `#materia/matematica` no menu. Assunto exigido por tipo: soma/subtração/multiplicação/divisão → `ma-quatro-operacoes`; frações → `ma-operacoes-fracoes`; porcentagem → `ma-porcentagem` (no menu, esconder o botão do tipo cujo assunto não está disponível). Exporte também `PRECISA_PASSO = ['ma-quatro-operacoes', 'ma-operacoes-fracoes', 'ma-porcentagem']`.

**Modelo de teste** — `tests/medidas.test.js` (início):
```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { montarRodadaMedidas, RODADAS_MEDIDAS } from '../app-aluna/js/motor/medidas.js';
const aleatorio = (s = 11) => () => (s = (s * 16807) % 2147483647) / 2147483647;
test('medidas: rodada com 2 de cada instrumento', () => {
  const r = montarRodadaMedidas(aleatorio());
  assert.equal(r.length, RODADAS_MEDIDAS);
});
```
Os testes devem sortear **2 000 contas de cada tipo** e conferir: o resultado final bate com a conta feita pelo JavaScript (`a + b`, `a - b`, `a * b`, `Math.floor(a / b)` e `a % b`, fração e porcentagem); toda etapa tem `certa` dentro de `opcoes`, sem opções repetidas e sem número negativo; soma tem "vai um"; subtração tem empréstimo e nenhum zero no minuendo; divisão não tem zero no meio do quociente; frações têm resultado ≤ 1 e mesmo denominador; porcentagem só usa 10/25/50/75/100 e dá resultado inteiro.

## ENTREGA — OBRIGATÓRIO
- **Não cole o código no chat.** Crie **arquivos para download**, um por módulo, com o **caminho do projeto no nome** (ex.: `app-aluna/js/telas/passo-a-passo.js`).
- Como são vários arquivos, entregue **um único `.zip`** com a mesma estrutura de pastas (`app-aluna/...` e `tests/...`).
- No chat, escreva só um resumo de 3 a 5 linhas: o que fez e o que testar.
