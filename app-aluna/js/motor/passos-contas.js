// Motor de sorteio e etapas para soma e subtração (5º ano); multiplicação e divisão ficam em passos-mult-div.js.
// Contrato de `efeito` enviado em cada etapa para orientar as animações da tela:
// - { acao: 'escrever', coluna, valor, vaiUm?, extraColuna?, extraValor? } -> desce `valor` e sobe `vaiUm`
// - { acao: 'emprestar', coluna } -> risca coluna vizinha (coluna + 1), diminui 1 e põe "1" na atual
// - { acao: 'agrupar', ate } -> marca os primeiros dígitos do dividendo
// - { acao: 'quociente', pos, valor } -> escreve dígito `valor` no quociente da chave
// - { acao: 'produto', linha, colFim, valor } -> mostra produto parcial a subtrair abaixo do dividendo
// - { acao: 'resto', linha, colFim, valor, baixar? } -> mostra resto parcial e desce próximo dígito

import { NOMES_ORDEM, formatarMilhar, intEntre, montarOpcoes } from './passos-comum.js';

export { formatarMilhar } from './passos-comum.js';
export { gerarMultiplicacao, gerarDivisao } from './passos-mult-div.js';

export function gerarSoma(rng = Math.random) {
  let a = 0;
  let b = 0;
  let temVaiUm = false;
  while (!temVaiUm) {
    const tamA = intEntre(3, 5, rng);
    const tamB = intEntre(3, tamA, rng);
    a = intEntre(10 ** (tamA - 1), 10 ** tamA - 1, rng);
    b = intEntre(10 ** (tamB - 1), 10 ** tamB - 1, rng);
    let vai = 0;
    const maxCols = Math.max(String(a).length, String(b).length);
    for (let c = 0; c < maxCols; c += 1) {
      const soma = (Math.floor(a / 10 ** c) % 10) + (Math.floor(b / 10 ** c) % 10) + vai;
      if (soma >= 10) { temVaiUm = true; vai = 1; } else { vai = 0; }
    }
  }

  const total = a + b;
  const cols = String(total).length;
  const passos = [];
  let vai = 0;

  for (let c = 0; c < cols; c += 1) {
    const da = Math.floor(a / 10 ** c) % 10;
    const db = Math.floor(b / 10 ** c) % 10;
    const somaCol = da + db + vai;
    const digito = somaCol % 10;
    const proxVai = Math.floor(somaCol / 10);
    const ordem = NOMES_ORDEM[c] || 'ordem';
    const veioTxt = vai ? ` + **${vai}** (que veio)` : '';

    if (somaCol >= 10) {
      const sing = c === 0 ? 'dezena' : c === 1 ? 'centena' : 'unidade de milhar';
      passos.push({
        pergunta: `Quanto dá a coluna das **${ordem}**? **${da} + ${db}**${veioTxt} = **${somaCol}**. O que escrevemos nessa coluna?`,
        certa: String(digito),
        opcoes: montarOpcoes(digito, [somaCol, (da + db) % 10, digito + 1, Math.abs(digito - 1)], rng),
        dica: `**${somaCol} ${ordem}** = **${proxVai} ${sing}** e **${digito} ${ordem}**: escreve **${digito}** e **vai ${proxVai}**!`,
        efeito: { acao: 'escrever', coluna: c, valor: digito, vaiUm: proxVai },
      });
    } else {
      passos.push({
        pergunta: `Quanto dá a coluna das **${ordem}**? **${da} + ${db}**${veioTxt}`,
        certa: String(digito),
        opcoes: montarOpcoes(digito, [da + db, digito + 1, Math.abs(digito - 1), digito + 2], rng),
        dica: vai
          ? `Não esqueça de somar o **${vai}** que subiu: **${da} + ${db} + ${vai} = ${somaCol}**.`
          : `Some com calma: **${da} + ${db} = ${somaCol}**.`,
        efeito: { acao: 'escrever', coluna: c, valor: digito, vaiUm: 0 },
      });
    }
    vai = proxVai;
  }

  return {
    tipo: 'soma',
    habilidade: 'EF05MA07',
    enunciado: `Calcule **${formatarMilhar(a)} + ${formatarMilhar(b)}** passo a passo.`,
    conta: { operacao: 'soma', a, b, total, colunas: cols },
    passos,
    explicacao: `**${formatarMilhar(a)} + ${formatarMilhar(b)} = ${formatarMilhar(total)}**. Os números somados são as **parcelas** e o resultado é a **soma ou total**.`,
  };
}

export function gerarSubtracao(rng = Math.random) {
  let a = 0;
  let b = 0;
  let valido = false;

  while (!valido) {
    const tamA = intEntre(3, 5, rng);
    const digA = Array.from({ length: tamA }, () => intEntre(1, 9, rng));
    a = Number(digA.join(''));
    const tamB = intEntre(3, tamA, rng);
    const digB = Array.from({ length: tamB }, (_, i) => (i === 0 ? intEntre(1, 9, rng) : intEntre(0, 9, rng)));
    b = Number(digB.join(''));
    if (b >= a) continue;

    let emprestimos = 0;
    let cadeia = false;
    const copiaA = [...digA].reverse();
    const copiaB = [...digB].reverse();

    for (let c = 0; c < tamA - 1; c += 1) {
      const db = copiaB[c] ?? 0;
      if (copiaA[c] < db) {
        emprestimos += 1;
        if (copiaA[c + 1] - 1 < (copiaB[c + 1] ?? 0)) { cadeia = true; break; }
        copiaA[c + 1] -= 1;
        copiaA[c] += 10;
      }
    }
    if (!cadeia && emprestimos >= 1 && copiaA[tamA - 1] >= (copiaB[tamA - 1] ?? 0)) valido = true;
  }

  const total = a - b;
  const cols = String(a).length;
  const digA = String(a).split('').map(Number).reverse();
  const digB = String(b).padStart(cols, '0').split('').map(Number).reverse();
  const passos = [];

  for (let c = 0; c < cols; c += 1) {
    const ordem = NOMES_ORDEM[c] || 'ordem';
    const sup = digA[c];
    const inf = digB[c];

    if (sup < inf) {
      passos.push({
        pergunta: `Na coluna das **${ordem}**, dá para tirar **${inf}** de **${sup}**?`,
        certa: 'Não',
        opcoes: ['Sim', 'Não'],
        dica: `Como **${sup}** é menor que **${inf}**, precisamos pedir **1** emprestado à coluna vizinha!`,
        efeito: { acao: 'emprestar', coluna: c },
      });
      digA[c + 1] -= 1;
      const novoSup = sup + 10;
      const dif = novoSup - inf;
      passos.push({
        pergunta: `Trocamos 1 da coluna vizinha por 10 **${ordem}**: ficamos com **${novoSup}**. Quanto dá **${novoSup} − ${inf}**?`,
        certa: String(dif),
        opcoes: montarOpcoes(dif, [inf - sup, dif + 1, Math.abs(dif - 1), novoSup + inf], rng),
        dica: `Cuidado para não fazer ${inf} − ${sup}! Calcule **${novoSup} − ${inf} = ${dif}**.`,
        efeito: { acao: 'escrever', coluna: c, valor: dif },
      });
    } else {
      const dif = sup - inf;
      passos.push({
        pergunta: `Na coluna das **${ordem}**, quanto dá **${sup} − ${inf}**?`,
        certa: String(dif),
        opcoes: montarOpcoes(dif, [dif + 1, Math.abs(dif - 1), sup + inf, dif + 2], rng),
        dica: `Subtraia o número de baixo do de cima: **${sup} − ${inf} = ${dif}**.`,
        efeito: { acao: 'escrever', coluna: c, valor: dif },
      });
    }
  }

  return {
    tipo: 'subtracao',
    habilidade: 'EF05MA07',
    enunciado: `Calcule **${formatarMilhar(a)} − ${formatarMilhar(b)}** passo a passo.`,
    conta: { operacao: 'subtracao', a, b, total, colunas: cols },
    passos,
    explicacao: `**${formatarMilhar(a)} − ${formatarMilhar(b)} = ${formatarMilhar(total)}**. Os termos da subtração são **minuendo**, **subtraendo** e **resto ou diferença**.`,
  };
}

