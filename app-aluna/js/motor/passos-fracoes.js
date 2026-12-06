// Motor de sorteio e etapas para frações (mesmo denominador e natural × fração) e porcentagem.
// Contrato de `efeito` enviado em cada etapa para orientar as animações da tela:
// - { acao: 'destacarDenominador' } -> pulsa os denominadores iguais das barras
// - { acao: 'juntarFrac' } -> desliza partes pintadas da 2ª barra para a 1ª (ou repete n vezes)
// - { acao: 'tirarFrac', quantos } -> esvazia `quantos` pedaços da barra na subtração
// - { acao: 'concluirFrac', num, den } -> marca a barra resultante completa
// - { acao: 'pintarGrade', quantos } -> pinta os `quantos` quadradinhos na grade 10×10
// - { acao: 'agruparGrade', partes } -> destaca divisões da grade (metade, quarta parte, etc.)
import { DENOMINADORES, intEntre, opcoesTexto, opcoesNumero } from './passos-ajudas.js';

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
