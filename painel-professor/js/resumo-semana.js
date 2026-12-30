// Resumo da semana para a família: texto curto dos 7 dias até o relatório, pronto para copiar (WhatsApp, e-mail).
// Só contas: quem mostra é telas/aluna.js. Veio do Ler e Brincar (30/12).
import { somarDias, dataBonita } from '../../app-aluna/js/util/datas.js';

const BOM = 0.7;    // a partir daqui: "foi bem"
const TRAVA = 0.6;  // abaixo disto: "vale rever"
const MAX_RODADAS = 15; // o relatório só traz as últimas 15 práticas
const quantos = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

// titulo: função id do assunto → nome.
export function resumoSemana(r, titulo) {
  const desde = somarDias(r.d, -6);
  const rodadas = (r.r || []).filter(([d]) => d >= desde && d <= r.d);
  const por = {};
  rodadas.forEach(([, aid, certas, total]) => { const x = (por[aid] ||= { aid, certas: 0, total: 0 }); x.certas += certas; x.total += total; });
  const l = Object.values(por).filter((x) => x.total).map((x) => ({ ...x, taxa: x.certas / x.total })).sort((a, b) => b.taxa - a.taxa);
  const certas = l.reduce((s, x) => s + x.certas, 0);
  const total = l.reduce((s, x) => s + x.total, 0);
  return { desde, ate: r.d, dias: (r.s || []).filter((d) => d >= desde && d <= r.d).length, praticas: rodadas.length, muitas: rodadas.length >= MAX_RODADAS,
    taxa: total ? certas / total : null, bem: l.filter((x) => x.taxa >= BOM).slice(0, 3).map((x) => titulo(x.aid)),
    rever: l.filter((x) => x.taxa < TRAVA).reverse().slice(0, 3).map((x) => titulo(x.aid)), caderno: Object.values(r.c || {}).reduce((s, n) => s + n, 0) };
}

export function textoSemana(nome, s) {
  const linhas = [`Estude com a Clau: semana de ${nome} (${dataBonita(s.desde)} a ${dataBonita(s.ate)})`];
  if (!s.dias && !s.praticas) linhas.push('Ainda sem estudo no app nesta semana. Que tal 10 minutos hoje?');
  else {
    linhas.push(`Estudou em ${quantos(s.dias, 'dia', 'dias')} e fez ${s.muitas ? 'pelo menos ' : ''}${quantos(s.praticas, 'prática', 'práticas')}${s.taxa === null ? '' : `, com ${Math.round(s.taxa * 100)}% de acertos`}.`);
    if (s.bem.length) linhas.push(`Foi bem em: ${s.bem.join('; ')}.`);
    if (s.rever.length) linhas.push(`Vale rever: ${s.rever.join('; ')}.`);
  }
  if (s.caderno) linhas.push(`No caderno de erros: ${quantos(s.caderno, 'questão', 'questões')} para refazer.`);
  return linhas.join('\n');
}
