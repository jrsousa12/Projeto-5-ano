// Motor de sorteio e etapas para multiplicação e divisão (5º ano). Contrato de `efeito`: ver passos-contas.js.
import { NOMES_ORDEM, formatarMilhar, intEntre, montarOpcoes } from './passos-comum.js';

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
