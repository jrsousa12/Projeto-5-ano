// Planilhas (CSV) com as notas das alunas, do último relatório de cada uma.
// Separador ";" e vírgula nos decimais: o Excel e o Google Planilhas em português abrem certinho.
import { ultimo } from './armazem.js';

const celula = (x) => {
  const t = String(x ?? '');
  return /[;"\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};
export const paraCsv = (linhas) => `﻿${linhas.map((l) => l.map(celula).join(';')).join('\r\n')}\r\n`;
const ordenadas = (alunas) => Object.values(alunas).sort((a, b) => a.nome.localeCompare(b.nome));

// Uma linha por aluna e assunto. materias: [{ nome, id, assuntos: [{ id, titulo, habilidades }] }] (só os liberados).
export function planilhaAssuntos(alunas, materias) {
  const linhas = [['Aluna', 'Data do relatório', 'Matéria', 'Assunto', 'Habilidades', 'Lição lida', 'Práticas', 'Melhor nota (%)',
    'Estrelas', 'No caderno de erros', 'Recorde do desafio da matéria']];
  ordenadas(alunas).forEach((al) => {
    const r = ultimo(al);
    materias.forEach((m) => m.assuntos.forEach((a) => {
      const [lido, melhor, est, rod] = r.a[a.id] || [0, 0, 0, 0];
      linhas.push([al.nome, r.d, m.nome, a.titulo, a.habilidades.join(' '), lido ? 'sim' : 'não', rod, rod ? melhor : '',
        est, r.c?.[a.id] || 0, r.k?.[`desafio-${m.id}`] ?? '']);
    }));
  });
  return linhas;
}

// Uma linha por aluna e habilidade BNCC praticada.
export function planilhaHabilidades(alunas, textoHabilidade = () => '') {
  const linhas = [['Aluna', 'Data do relatório', 'Habilidade', 'Acertos', 'Erros', 'Acertos (%)', 'Descrição']];
  ordenadas(alunas).forEach((al) => {
    const r = ultimo(al);
    Object.entries(r.h).sort().forEach(([cod, [a, e]]) => {
      if (a + e) linhas.push([al.nome, r.d, cod, a, e, Math.round((a / (a + e)) * 100), textoHabilidade(cod)]);
    });
  });
  return linhas;
}

// Baixa o arquivo no aparelho (nada vai para a internet).
export function baixar(nome, texto) {
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: nome });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
