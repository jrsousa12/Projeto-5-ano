// Sorteio e etapas de porcentagem (10%, 25%, 50%, 75%, 100%) para o Passo a Passo.
import { PORCENTAGENS, intEntre, opcoesTexto, opcoesNumero } from './passos-ajudas.js';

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
