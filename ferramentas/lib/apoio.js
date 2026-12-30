// Texto de leitura e figura de uma questão, por escrito, para os relatórios que o dono lê.
// Na malha, o motor já conta a área e o perímetro, para conferir o gabarito.
import { descreverFigura } from '../../app-aluna/js/figuras/index.js';
import { medir } from '../../app-aluna/js/figuras/malha.js';
import { numero } from '../../app-aluna/js/figuras/comum.js';

const DETALHES = {
  tabela: (f) => [f.colunas, ...f.linhas].map((l) => l.join(' | ')),
  grafico: (f) => [f.barras.map(([n, v]) => `${n}: ${numero(v)}`).join(' · ')],
  reta: (f) => [f.pontos.map((p) => `${p.nome} está em ${numero(p.em)}`).join(' · ')],
  malha: (f) => f.figuras.map((g) => {
    const { area, perimetro } = medir(g.pontos);
    return `figura ${g.nome || ''}: área de ${numero(area)} quadradinhos; perímetro de ${perimetro === null ? '(há lado inclinado: conferir)' : `${perimetro} lados`}`;
  }),
  mapa: (f) => [f.lugares.map((x) => `${x.icone} ${x.nome} em ${x.em}`).join(' · '), ...(f.caminho ? [`caminho: ${f.caminho.join(' → ')}`] : [])],
  formas: (f) => [f.itens.map((x) => `${x.nome || 'forma'} = ${x.forma}`).join(' · ')],
  quadrinhos: (f) => f.quadros.map((q, i) => `cena do quadro ${i + 1}: ${q.cena || '(sem desenho)'}`),
  cartaz: (f) => [`desenho: ${f.imagem}`],
};

export function apoioTexto(q) {
  const l = q.texto ? q.texto.split('\n').map((x) => `> ${x}`) : [];
  if (!q.figura) return l;
  return [...l, `> 🖼️ ${descreverFigura(q.figura)}`, ...DETALHES[q.figura.tipo](q.figura).filter(Boolean).map((x) => `> ${x}`)].join('\n>\n').split('\n');
}
