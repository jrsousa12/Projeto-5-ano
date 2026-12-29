// Escolhe a peça certa para cada tipo de questão.
import { enunciadoHtml, montarEscolha } from './escolha.js';
import { montarLigar } from './ligar.js';
import { montarOrdenar } from './ordenar.js';
import { md } from '../util/html.js';
import { respostaCerta } from './corrigir.js';

// q.texto (opcional): texto de leitura mostrado antes da pergunta (quebras de linha valem).
export const textoHtml = (q) => (q.texto ? `<div class="texto-leitura">${md(q.texto)}</div>` : '');

export function enunciado(q) {
  return textoHtml(q) + pergunta(q);
}

function pergunta(q) {
  if (q.tipo === 'ligar' || q.tipo === 'ordenar') return `<p class="enunciado">${md(q.enunciado)}</p>`;
  return enunciadoHtml(q);
}

// responder(resposta, marcar) é chamado uma vez; marcar(certa) pinta as opções.
export function montarQuestao(q, el, responder) {
  if (q.tipo === 'ligar') return montarLigar(q, el, responder);
  if (q.tipo === 'ordenar') return montarOrdenar(q, el, responder);
  return montarEscolha(q, el, responder);
}

// Correção depois de responder: resposta certa (com negrito) e explicação.
// O texto fica num <span>: a caixa .explicacao é flex, e sem o span cada pedaço em negrito virava uma coluna.
export const respostaCertaHtml = (q) => `<p><b>Resposta certa:</b> ${md(respostaCerta(q))}</p>`;
export const explicacaoHtml = (q, extra = '') => `<p class="explicacao"><span>${md(q.explicacao)}</span>${extra}</p>`;

// Texto da questão para a voz.
export function textoParaOuvir(q) {
  return q.texto ? `${q.texto} ${perguntaParaOuvir(q)}` : perguntaParaOuvir(q);
}

function perguntaParaOuvir(q) {
  if (q.tipo === 'vf') return `Verdadeiro ou falso? ${q.afirmacao}`;
  // Só o enunciado: ler as alternativas na ordem do arquivo entregaria a certa (é sempre a 1ª).
  return q.enunciado || '';
}
