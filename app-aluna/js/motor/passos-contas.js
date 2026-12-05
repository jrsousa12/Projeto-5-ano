// Motor de sorteio e etapas para soma, subtração, multiplicação e divisão (5º ano).
// Contrato de `efeito` enviado em cada etapa para orientar as animações da tela:
// - { acao: 'escrever', coluna, valor, vaiUm?, extraColuna?, extraValor? } -> desce `valor` e sobe `vaiUm`
// - { acao: 'emprestar', coluna } -> risca coluna vizinha (coluna + 1), diminui 1 e põe "1" na atual
// - { acao: 'agrupar', ate } -> marca os primeiros dígitos do dividendo
// - { acao: 'quociente', pos, valor } -> escreve dígito `valor` no quociente da chave
// - { acao: 'produto', linha, colFim, valor } -> mostra produto parcial a subtrair abaixo do dividendo
// - { acao: 'resto', linha, colFim, valor, baixar? } -> mostra resto parcial e desce próximo dígito

const NOMES_ORDEM = ['unidades', 'dezenas', 'centenas', 'unidades de milhar', 'dezenas de milhar'];

export function formatarMilhar(n) {
  return String(Math.trunc(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
}

const intEntre = (min, max, rng) => Math.floor(rng() * (max - min + 1)) + min;

function embaralharLista(lista, rng) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function montarOpcoes(certa, candidatos, rng) {
  const cStr = String(certa);
  const unicos = new Set([cStr]);
  for (const cand of candidatos) {
    const num = Number(cand);
    if (!Number.isNaN(num) && num >= 0 && String(cand) !== cStr) unicos.add(String(cand));
    if (unicos.size === 4) break;
  }
  let extra = Math.max(1, Number(certa) || 1);
  while (unicos.size < 4) {
    unicos.add(String(extra));
    extra += 1;
  }
  return embaralharLista([...unicos], rng);
}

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

export function gerarMultiplicacao(rng = Math.random) {
  const a = intEntre(102, 989, rng);
  const b = intEntre(2, 9, rng);
  const total = a * b;
  const cols = String(total).length;
  const passos = [];
  let vai = 0;

  for (let c = 0; c < 3; c += 1) {
    const da = Math.floor(a / 10 ** c) % 10;
    const prod = da * b + vai;
    const digito = prod % 10;
    const proxVai = Math.floor(prod / 10);
    const ordem = NOMES_ORDEM[c];
    const veioTxt = vai ? `; com o **${vai}** que veio, quantas **${ordem}**?` : `, quantas **${ordem}**?`;
    const isUltima = c === 2 && proxVai > 0;

    passos.push({
      pergunta: `**${b} × ${da} ${ordem}** = **${da * b}**${veioTxt}`,
      certa: String(isUltima ? prod : digito),
      opcoes: montarOpcoes(isUltima ? prod : digito, [(da * b) % 10, da + b + vai, prod, (digito + 1) % 10, Math.abs(digito - 1)], rng),
      dica: isUltima
        ? `Como é a última coluna, escrevemos o **${prod}** inteiro!`
        : proxVai > 0
          ? `**${prod}** = escreve **${digito}** e **vai ${proxVai}** para a próxima coluna!`
          : `**${b} × ${da}${vai ? ` + ${vai}` : ''} = ${prod}**.`,
      efeito: isUltima
        ? { acao: 'escrever', coluna: c, valor: digito, extraColuna: 3, extraValor: proxVai }
        : { acao: 'escrever', coluna: c, valor: digito, vaiUm: proxVai },
    });
    vai = proxVai;
  }

  return {
    tipo: 'multiplicacao',
    habilidade: 'EF05MA08',
    enunciado: `Calcule **${formatarMilhar(a)} × ${b}** passo a passo.`,
    conta: { operacao: 'multiplicacao', a, b, total, colunas: cols },
    passos,
    explicacao: `**${formatarMilhar(a)} × ${b} = ${formatarMilhar(total)}**. Na multiplicação, os números multiplicados são os **fatores** e o resultado é o **produto**.`,
  };
}

export function gerarDivisao(rng = Math.random) {
  let dividendo = 0;
  let divisor = 0;
  let quociente = 0;

  while (true) {
    dividendo = intEntre(105, 989, rng);
    divisor = intEntre(2, 9, rng);
    quociente = Math.floor(dividendo / divisor);
    const qStr = String(quociente);
    if (quociente >= 12 && !(qStr.length === 3 && qStr[1] === '0')) break;
  }

  const restoFinal = dividendo % divisor;
  const digitos = String(dividendo).split('').map(Number);
  const passos = [];
  let idx = 0;
  let parcial = digitos[0];
  let linhaAtual = 0;
  const naoCabe = parcial < divisor;

  passos.push({
    pergunta: `**${parcial} centena${parcial > 1 ? 's' : ''}** dá para dividir por **${divisor}**?`,
    certa: naoCabe ? 'Não' : 'Sim',
    opcoes: ['Sim', 'Não'],
    dica: naoCabe
      ? `**${parcial}** é menor que **${divisor}**. Juntamos com as dezenas e pegamos **${digitos[0]}${digitos[1]}**!`
      : `Como **${parcial}** é maior ou igual a **${divisor}**, começamos dividindo **${parcial}**!`,
    efeito: { acao: 'agrupar', ate: naoCabe ? 1 : 0 },
  });

  if (naoCabe) { parcial = digitos[0] * 10 + digitos[1]; idx = 1; }

  let posQuociente = 0;
  while (idx < digitos.length) {
    const qDig = Math.floor(parcial / divisor);
    const prod = qDig * divisor;
    const restoParcial = parcial - prod;
    const temProximo = idx + 1 < digitos.length;
    const proxDigito = temProximo ? digitos[idx + 1] : null;

    passos.push(
      {
        pergunta: `Quantas vezes o **${divisor}** cabe em **${parcial}**? (**${parcial} ÷ ${divisor}**)`,
        certa: String(qDig),
        opcoes: montarOpcoes(qDig, [qDig + 1, Math.max(1, qDig - 1), qDig + 2, divisor], rng),
        dica: `Pense na tabuada do **${divisor}**: qual número vezes **${divisor}** chega mais perto de **${parcial}** sem passar?`,
        efeito: { acao: 'quociente', pos: posQuociente, valor: qDig },
      },
      {
        pergunta: `Quanto dá **${divisor} × ${qDig}** para tirar de **${parcial}**?`,
        certa: String(prod),
        opcoes: montarOpcoes(prod, [(qDig + 1) * divisor, Math.max(0, (qDig - 1) * divisor), divisor + qDig, prod + 1], rng),
        dica: `Multiplique o divisor pelo algarismo do quociente: **${divisor} × ${qDig} = ${prod}**.`,
        efeito: { acao: 'produto', linha: linhaAtual, colFim: idx, valor: prod },
      },
      {
        pergunta: `Quanto sobra? **${parcial} − ${prod} = ?**`,
        certa: String(restoParcial),
        opcoes: montarOpcoes(restoParcial, [restoParcial + 1, Math.abs(restoParcial - 1), divisor - restoParcial, prod], rng),
        dica: temProximo
          ? `**${parcial} − ${prod} = ${restoParcial}**. Depois, baixamos o próximo algarismo (**${proxDigito}**)!`
          : `**${parcial} − ${prod} = ${restoParcial}**. Esse é o **resto** da divisão!`,
        efeito: { acao: 'resto', linha: linhaAtual + 1, colFim: idx, valor: restoParcial, baixar: temProximo ? { col: idx + 1, digito: proxDigito } : null },
      },
    );

    linhaAtual += 2;
    posQuociente += 1;
    idx += 1;
    if (temProximo) parcial = restoParcial * 10 + proxDigito;
  }

  return {
    tipo: 'divisao',
    habilidade: 'EF05MA08',
    enunciado: `Resolva a divisão **${dividendo} ÷ ${divisor}** na chave.`,
    conta: { operacao: 'divisao', dividendo, divisor, quociente, resto: restoFinal },
    passos,
    explicacao: `**${dividendo} ÷ ${divisor} = ${quociente}**${restoFinal ? ` (resto **${restoFinal}**)` : ' (divisão exata)'}. Termos: **dividendo** (${dividendo}), **divisor** (${divisor}), **quociente** (${quociente}) e **resto** (${restoFinal}). Prova real: **${quociente} × ${divisor}${restoFinal ? ` + ${restoFinal}` : ''} = ${dividendo}**.`,
  };
}
