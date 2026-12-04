// Jogos de ordem: "Ordem dos fatos" (História), "Monte a cadeia alimentar" (Ciências) e "Trem das frações"
// (Matemática). Cada rodada: { pergunta, itens (ordem certa), explica }. A tela usa a questão ordenar.
import { embaralhar } from '../util/sorteio.js';
import { FATOS, CADEIAS } from './fichas-ordem.js';
import { sortearTrem } from './trem-fracoes.js';

const PAPEIS = ['produtor', 'consumidor primário', 'consumidor secundário', 'consumidor']; // o livro vai até o secundário

export const JOGOS_ORDEM = {
  fatos: { titulo: '📜 Ordem dos fatos', materia: 'historia', precisa: ['hi-constituicao'],
    instrucao: 'Toque nos cartões na <strong>ordem certa</strong>, do primeiro ao último.',
    montar: (al) => embaralhar(FATOS, al).map((f) => ({ pergunta: f.titulo, itens: f.itens, explica: f.itens.map((t, i) => `${i + 1}º ${t}`).join('<br>') })) },
  cadeia: { titulo: '🌿 Monte a cadeia alimentar', materia: 'ciencias', precisa: ['ci-cadeia-alimentar'],
    instrucao: 'Comece pelo <strong>produtor</strong> (a planta) e siga até o último consumidor: quem é comido vem antes de quem come.',
    montar: (al) => embaralhar(CADEIAS, al).slice(0, 5).map((c) => ({ pergunta: 'Monte a cadeia alimentar (quem é comido → quem come):', itens: c,
      explica: c.map((t, i) => `<strong>${t}</strong> (${PAPEIS[i]})`).join(' → ') })) },
  fracoes: { titulo: '🚂 Trem das frações', materia: 'matematica', precisa: ['ma-comparar-fracoes'],
    instrucao: 'Monte o trem em <strong>ordem crescente</strong>: da menor fração para a maior.',
    montar: (al) => Array.from({ length: 6 }, (_, k) => ({ pergunta: 'Da menor para a maior:', ...sortearTrem(al, k < 2) })) },
};

export const montarRodadaOrdem = (tipo, al = Math.random) => JOGOS_ORDEM[tipo].montar(al);
