// Escolhe a peça certa para cada tipo de questão.
import { enunciadoHtml, montarEscolha } from './escolha.js';
import { montarLigar } from './ligar.js';
import { montarOrdenar } from './ordenar.js';
import { md } from '../util/html.js';

export function enunciado(q) {
  if (q.tipo === 'ligar' || q.tipo === 'ordenar') return `<p class="enunciado">${md(q.enunciado)}</p>`;
  return enunciadoHtml(q);
}

// responder(resposta, marcar) é chamado uma vez; marcar(certa) pinta as opções.
export function montarQuestao(q, el, responder) {
  if (q.tipo === 'ligar') return montarLigar(q, el, responder);
  if (q.tipo === 'ordenar') return montarOrdenar(q, el, responder);
  return montarEscolha(q, el, responder);
}

// Texto da questão para a voz.
export function textoParaOuvir(q) {
  if (q.tipo === 'vf') return `Verdadeiro ou falso? ${q.afirmacao}`;
  // Só o enunciado: ler as alternativas na ordem do arquivo entregaria a certa (é sempre a 1ª).
  return q.enunciado || '';
}
