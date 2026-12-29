// Motor de revisão: registra respostas, caderno de erros e revisão espaçada.
// Erro → entra no caderno e volta amanhã. Acerto no caderno → volta em 3 e 7 dias;
// sai depois de 2 acertos seguidos.
import { somarDias } from '../util/datas.js';
import { contarResposta } from './missao.js';
import { juntarRecente, situacaoHabilidade } from './metas.js';
import { descritorDe } from './saeb.js';
import { daFigurinha, ganharFigurinha } from './figurinhas.js';

const INTERVALOS = [1, 3, 7];
const ACERTOS_PARA_SAIR = 2;

// Soma a resposta na habilidade (BNCC) ou no descritor (Saeb), com a janela das últimas.
function contar(mapa, cod, certa) {
  const x = (mapa[cod] ||= { acertos: 0, erros: 0 });
  certa ? x.acertos++ : x.erros++;
  x.recentes = juntarRecente(x.recentes, certa);
}

export function registrarResposta(estado, q, assuntoId, certa, hoje) {
  const reg = (estado.questoes[q.id] ||= { vistas: 0, acertos: 0, erros: 0, ultima: hoje });
  reg.vistas++;
  reg.ultima = hoje;
  certa ? reg.acertos++ : reg.erros++;

  if (q.habilidade) contar(estado.habilidades, q.habilidade, certa);
  const d = descritorDe(q, assuntoId);
  if (d) contar((estado.descritores ||= {}), d, certa);

  estado.seqAcertos = certa ? estado.seqAcertos + 1 : 0;
  estado.maiorSeq = Math.max(estado.maiorSeq, estado.seqAcertos);

  const cad = estado.caderno[q.id];
  if (!certa) {
    estado.caderno[q.id] = { assunto: assuntoId, proxima: somarDias(hoje, INTERVALOS[0]), etapa: 0, seguidos: 0 };
  } else if (cad) {
    cad.seguidos++;
    if (cad.seguidos >= ACERTOS_PARA_SAIR) {
      delete estado.caderno[q.id];
      estado.cadernoLimpos++;
    } else {
      cad.etapa = Math.min(cad.etapa + 1, INTERVALOS.length - 1);
      cad.proxima = somarDias(hoje, INTERVALOS[cad.etapa]);
    }
  }
  if (!estado.dias.includes(hoje)) estado.dias = [...estado.dias, hoje].slice(-90);
  contarResposta(estado, hoje);
  if (certa && daFigurinha(assuntoId)) ganharFigurinha(estado, hoje);
}

// Questões do caderno que já chegaram no dia de revisar.
// aids (opcional): só os assuntos dessa lista (ex.: os da próxima prova).
export function paraRevisarHoje(estado, hoje, aids = null) {
  const so = aids?.length ? new Set(aids) : null;
  return Object.entries(estado.caderno)
    .filter(([, c]) => c.proxima <= hoje && (!so || so.has(c.assunto)))
    .map(([id, c]) => ({ id, assunto: c.assunto }));
}

// Acerto (0 a 1) de cada habilidade, da mais fraca para a mais forte.
export function habilidadesFracas(estado) {
  return Object.entries(estado.habilidades)
    .map(([cod, h]) => ({ cod, total: h.acertos + h.erros, taxa: h.acertos / Math.max(1, h.acertos + h.erros), meta: situacaoHabilidade(h.acertos, h.erros, h.recentes) }))
    .filter((h) => h.total > 0)
    .sort((a, b) => a.taxa - b.taxa);
}
