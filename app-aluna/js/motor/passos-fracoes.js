// Motor de sorteio e etapas para frações (mesmo denominador e natural × fração) e porcentagem.
// Contrato de `efeito` enviado em cada etapa para orientar as animações da tela:
// - { acao: 'destacarDenominador' } -> pulsa os denominadores iguais das barras
// - { acao: 'juntarFrac' } -> desliza partes pintadas da 2ª barra para a 1ª (ou repete n vezes)
// - { acao: 'tirarFrac', quantos } -> esvazia `quantos` pedaços da barra na subtração
// - { acao: 'concluirFrac', num, den } -> marca a barra resultante completa
// - { acao: 'pintarGrade', quantos } -> pinta os `quantos` quadradinhos na grade 10×10
// - { acao: 'agruparGrade', partes } -> destaca divisões da grade (metade, quarta parte, etc.)

const DENOMINADORES = [3, 4, 5, 6, 7, 8, 9, 10];
const PORCENTAGENS = [10, 25, 50, 75, 100];

function intEntre(min, max, aleatorio) {
  return Math.floor(aleatorio() * (max - min + 1)) + min;
}

function embaralharLista(lista, aleatorio) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function opcoesTexto(certa, candidatos, aleatorio) {
  const unicos = new Set([String(certa)]);
  for (const c of candidatos) {
    if (c && String(c) !== String(certa)) unicos.add(String(c));
    if (unicos.size === 4) break;
  }
  return embaralharLista([...unicos], aleatorio);
}

function opcoesNumero(certa, candidatos, aleatorio) {
  const unicos = new Set([String(certa)]);
  for (const c of candidatos) {
    const n = Number(c);
    if (!Number.isNaN(n) && n >= 0 && String(n) !== String(certa)) unicos.add(String(n));
    if (unicos.size === 4) break;
  }
  let extra = Math.max(1, Number(certa) + 1);
  while (unicos.size < 4) {
    unicos.add(String(extra));
    extra += 1;
  }
  return embaralharLista([...unicos], aleatorio);
}

export function gerarFracoes(aleatorio = Math.random) {
  const modos = ['soma', 'subtracao', 'multiplicacao'];
  const modo = modos[intEntre(0, 2, aleatorio)];
  const den = DENOMINADORES[intEntre(0, DENOMINADORES.length - 1, aleatorio)];

  if (modo === 'soma') {
    const n1 = intEntre(1, den - 2, aleatorio);
    const n2 = intEntre(1, den - n1, aleatorio);
    const resNum = n1 + n2;
    const fracRes = `${resNum}/${den}`;

    return {
      tipo: 'fracoes',
      habilidade: 'EF06MA10',
      enunciado: `Calcule **${n1}/${den} + ${n2}/${den}** usando as barras.`,
      conta: { operacao: 'fracao-soma', n1, n2, den, resNum },
      passos: [
        {
          pergunta: 'O **denominador** (em quantas partes o inteiro foi dividido) muda quando somamos frações iguais?',
          certa: 'Não',
          opcoes: ['Sim', 'Não'],
          dica: `As duas barras continuam divididas em **${den}** partes iguais; só juntamos as fatias pintadas!`,
          efeito: { acao: 'destacarDenominador' },
        },
        {
          pergunta: `Juntando as partes pintadas das duas barras: **${n1} + ${n2} = ?**`,
          certa: String(resNum),
          opcoes: opcoesNumero(resNum, [resNum + 1, Math.max(1, resNum - 1), den, n1 * n2], aleatorio),
          dica: `Conte todas as partes pintadas juntas: **${n1} + ${n2} = ${resNum}**.`,
          efeito: { acao: 'juntarFrac' },
        },
        {
          pergunta: 'Qual é a **fração** do resultado?',
          certa: fracRes,
          opcoes: opcoesTexto(fracRes, [`${resNum}/${den * 2}`, `${Math.min(den, resNum + 1)}/${den}`, `${Math.max(1, resNum - 1)}/${den}`, `${den}/${resNum}`], aleatorio),
          dica: `Cuidado para não somar os denominadores (${den} + ${den})! O resultado é **${fracRes}**.`,
          efeito: { acao: 'concluirFrac', num: resNum, den },
        },
      ],
      explicacao: `**${n1}/${den} + ${n2}/${den} = ${fracRes}**. Na adição de frações com o mesmo denominador, conservamos o **denominador** (${den}) e somamos os **numeradores** (${n1} + ${n2} = ${resNum}).`,
    };
  }

  if (modo === 'subtracao') {
    const n1 = intEntre(2, den, aleatorio);
    const n2 = intEntre(1, n1 - 1, aleatorio);
    const resNum = n1 - n2;
    const fracRes = `${resNum}/${den}`;

    return {
      tipo: 'fracoes',
      habilidade: 'EF06MA10',
      enunciado: `Calcule **${n1}/${den} − ${n2}/${den}** usando a barra.`,
      conta: { operacao: 'fracao-sub', n1, n2, den, resNum },
      passos: [
        {
          pergunta: 'Na subtração de frações de mesmo denominador, o **denominador** continua igual?',
          certa: 'Sim',
          opcoes: ['Sim', 'Não'],
          dica: `O tamanho de cada fatia não muda: o inteiro continua dividido em **${den}** partes.`,
          efeito: { acao: 'destacarDenominador' },
        },
        {
          pergunta: `Tirando **${n2}** partes pintadas de **${n1}**: **${n1} − ${n2} = ?**`,
          certa: String(resNum),
          opcoes: opcoesNumero(resNum, [n1 + n2, resNum + 1, Math.max(0, resNum - 1), den - n1], aleatorio),
          dica: `Retire **${n2}** partes pintadas da barra: sobram **${n1} − ${n2} = ${resNum}**.`,
          efeito: { acao: 'tirarFrac', quantos: n2 },
        },
        {
          pergunta: 'Qual é a **fração** que sobrou?',
          certa: fracRes,
          opcoes: opcoesTexto(fracRes, [`${resNum}/0`, `${n1 + n2}/${den}`, `${Math.min(den, resNum + 1)}/${den}`, `${n2}/${den}`], aleatorio),
          dica: `Sobraram **${resNum}** partes de **${den}**, ou seja, **${fracRes}**.`,
          efeito: { acao: 'concluirFrac', num: resNum, den },
        },
      ],
      explicacao: `**${n1}/${den} − ${n2}/${den} = ${fracRes}**. Conservamos o **denominador** (${den}) e subtraímos os **numeradores** (${n1} − ${n2} = ${resNum}).`,
    };
  }

  // Multiplicação: natural × fração com resultado <= 1 inteiro
  const mult = intEntre(2, 4, aleatorio);
  const denMult = Math.max(den, mult * intEntre(1, 2, aleatorio));
  const numBase = intEntre(1, Math.floor(denMult / mult), aleatorio);
  const resNum = mult * numBase;
  const fracRes = `${resNum}/${denMult}`;

  return {
    tipo: 'fracoes',
    habilidade: 'EF05MA03',
    enunciado: `Calcule **${mult} × ${numBase}/${denMult}** juntando as barras.`,
    conta: { operacao: 'fracao-mult', mult, numBase, den: denMult, resNum },
    passos: [
      {
        pergunta: `**${mult} × ${numBase}/${denMult}** é repetir **${numBase}/${denMult}** quantas vezes?`,
        certa: String(mult),
        opcoes: opcoesNumero(mult, [numBase, denMult, mult + 1, Math.max(1, mult - 1)], aleatorio),
        dica: `Multiplicar por **${mult}** é somar **${numBase}/${denMult}** exatamente **${mult}** vezes!`,
        efeito: { acao: 'destacarDenominador' },
      },
      {
        pergunta: `Juntando todas as partes pintadas: **${mult} × ${numBase} = ?**`,
        certa: String(resNum),
        opcoes: opcoesNumero(resNum, [mult + numBase, resNum + 1, Math.max(1, resNum - 1), denMult], aleatorio),
        dica: `Multiplique o número natural pelo numerador: **${mult} × ${numBase} = ${resNum}**.`,
        efeito: { acao: 'juntarFrac' },
      },
      {
        pergunta: 'Qual é a **fração** final?',
        certa: fracRes,
        opcoes: opcoesTexto(fracRes, [`${resNum}/${denMult * mult}`, `${mult + numBase}/${denMult}`, `${Math.min(denMult, resNum + 1)}/${denMult}`, `${numBase}/${denMult}`], aleatorio),
        dica: `O denominador **${denMult}** não é multiplicado! A resposta é **${fracRes}**.`,
        efeito: { acao: 'concluirFrac', num: resNum, den: denMult },
      },
    ],
    explicacao: `**${mult} × ${numBase}/${denMult} = ${fracRes}**, pois repetimos **${numBase}/${denMult}** ${mult} vezes e mantemos o denominador **${denMult}**.`,
  };
}

export function gerarPorcentagem(aleatorio = Math.random) {
  const pct = PORCENTAGENS[intEntre(0, PORCENTAGENS.length - 1, aleatorio)];
  const divisorMap = { 10: 10, 25: 4, 50: 2, 75: 4, 100: 1 };
  const parteTextoMap = {
    10: 'décima parte',
    25: 'quarta parte',
    50: 'metade',
    75: 'três quartos',
    100: 'o todo (inteiro)',
  };

  const div = divisorMap[pct];
  const base = div * intEntre(3, 45, aleatorio);
  const resultado = (base * pct) / 100;

  const passos = [
    {
      pergunta: `**${pct}%** significa quantos quadradinhos pintados na grade de **100**?`,
      certa: String(pct),
      opcoes: opcoesNumero(pct, [100 - pct || 10, pct === 100 ? 50 : pct * 2, Math.max(5, pct - 5), 100], aleatorio),
      dica: `O símbolo **%** ("por cento") quer dizer **por 100**: então **${pct}%** são **${pct}** de 100!`,
      efeito: { acao: 'pintarGrade', quantos: pct },
    },
    {
      pergunta: `Olhando a grade pintada, **${pct}%** corresponde a que parte do todo?`,
      certa: parteTextoMap[pct],
      opcoes: opcoesTexto(parteTextoMap[pct], ['metade', 'quarta parte', 'décima parte', 'três quartos', 'o todo (inteiro)'], aleatorio),
      dica: pct === 75
        ? '75 quadradinhos são 3 grupos de 25, ou seja, **três quartos**!'
        : pct === 100
          ? '100 de 100 preenche **o todo (inteiro)**!'
          : `100 ÷ ${div} = ${pct}, então **${pct}%** é a **${parteTextoMap[pct]}** do todo.`,
      efeito: { acao: 'agruparGrade', pct },
    },
  ];

  if (pct === 100) {
    passos.push({
      pergunta: `Quanto é **100% de ${base}** (o inteiro todo)?`,
      certa: String(base),
      opcoes: opcoesNumero(base, [100, Math.round(base / 2), base + 100, Math.max(10, base - 10)], aleatorio),
      dica: `**100%** é o valor completo, sem tirar nada: **${base}**!`,
      efeito: { acao: 'concluirGrade', resultado },
    });
  } else if (pct === 75) {
    const quarto = base / 4;
    passos.push({
      pergunta: `Primeiro achamos **1 quarta parte** (25%) de **${base}**: quanto dá **${base} ÷ 4**?`,
      certa: String(quarto),
      opcoes: opcoesNumero(quarto, [25, Math.round(base / 2), quarto + 5, Math.max(1, quarto - 5)], aleatorio),
      dica: `Divida **${base}** em 4 partes iguais: **${base} ÷ 4 = ${quarto}**.`,
      efeito: { acao: 'destacarQuarto', quarto },
    });
    passos.push({
      pergunta: `Como **75%** são **3 quartas partes**, quanto dá **3 × ${quarto}**?`,
      certa: String(resultado),
      opcoes: opcoesNumero(resultado, [75, quarto, base - 25, resultado + quarto], aleatorio),
      dica: `Cuidado para não responder 75! Multiplique: **3 × ${quarto} = ${resultado}**.`,
      efeito: { acao: 'concluirGrade', resultado },
    });
  } else {
    passos.push({
      pergunta: `Quanto é a **${parteTextoMap[pct]}** de **${base}**? (**${base} ÷ ${div} = ?**)`,
      certa: String(resultado),
      opcoes: opcoesNumero(resultado, [pct, base - pct, resultado + div, Math.max(1, resultado - div)], aleatorio),
      dica: `Não confunda com o número **${pct}**! Calcule **${base} ÷ ${div} = ${resultado}**.`,
      efeito: { acao: 'concluirGrade', resultado },
    });
  }

  return {
    tipo: 'porcentagem',
    habilidade: 'EF05MA06',
    enunciado: `Calcule **${pct}% de ${base}** com ajuda da grade 10 × 10.`,
    conta: { operacao: 'porcentagem', pct, base, resultado },
    passos,
    explicacao: `**${pct}% de ${base} = ${resultado}**, porque **${pct}%** equivale a **${parteTextoMap[pct]}** do total (${base}).`,
  };
}
