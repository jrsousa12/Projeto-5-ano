// Calendário (#calendario): cadastrar, editar e apagar provas, trabalhos e entregas → um link com tudo (app-aluna/#c=...).
import { esc } from '../../../app-aluna/js/util/html.js';
import { hoje, dataBonita } from '../../../app-aluna/js/util/datas.js';
import { toast } from '../../../app-aluna/js/comum.js';
import { TIPOS_CALENDARIO, novoCalendario, calendarioParaLink } from '../../../app-aluna/js/motor/calendario.js';
import { listaMaterias, pronto, infoAssunto, definirCalendario } from '../conteudo.js';
import { ultimo } from '../armazem.js';
import { linkParaAluna, mostrarLink } from '../link-pronto.js';

const itensDe = (painel) => painel.dados.calendario?.itens || [];

function guardar(painel, itens) {
  painel.dados.calendario = novoCalendario(painel.dados.calendario, itens);
  painel.gravar();
  definirCalendario(painel.dados.calendario);
}

function formulario(x) {
  const opcoes = (lista, atual) => lista.map(([v, nome]) => `<option value="${v}" ${v === atual ? 'selected' : ''}>${esc(nome)}</option>`).join('');
  const caixas = listaMaterias().map((m) => `<fieldset class="escolha-materia" data-materia="${m.id}"><legend>${m.icone} O que cai na prova (opcional)</legend>
    <p class="nota">Sem marcar nada, valem todos os assuntos da matéria.</p>
    ${m.assuntos.filter((a) => pronto(a.id)).map((a) => `<label class="chave"><input type="checkbox" name="a" value="${a.id}" ${x?.a.includes(a.id) ? 'checked' : ''}> ${esc(a.titulo)}</label>`).join('')}</fieldset>`).join('');
  return `<form class="form-tarefa form-calendario">
    <h2 class="titulo-secao">${x ? '✏️ Mudar a data' : '➕ Nova data'}</h2>
    <label>Tipo<select name="t">${opcoes(Object.entries(TIPOS_CALENDARIO).map(([v, t]) => [v, `${t.icone} ${t.nome}`]), x?.t || 'prova')}</select></label>
    <label>Matéria<select name="m">${opcoes(listaMaterias().map((m) => [m.id, m.nome]), x?.m)}</select></label>
    <label>Data<input type="date" name="d" required value="${x?.d || ''}"></label>
    <label>Recado (opcional)<textarea name="r" maxlength="120" rows="2" placeholder="Ex.: Levar régua e lápis de cor.">${esc(x?.r || '')}</textarea></label>
    ${caixas}
    <p class="aviso" role="alert"></p>
    <button class="btn grande" type="submit">${x ? 'Guardar a mudança' : 'Pôr no calendário'}</button>
    ${x ? '<a class="btn sec" href="#calendario">Cancelar</a>' : ''}</form>`;
}

function linha(x) {
  const m = listaMaterias().find((y) => y.id === x.m);
  const t = TIPOS_CALENDARIO[x.t];
  return `<article class="tarefa-enviada" data-item="${x.i}"><p><b>${dataBonita(x.d)}</b> · ${t.icone} ${t.nome} de ${esc(m?.nome || x.m)}</p>
    ${x.r ? `<p class="nota">“${esc(x.r)}”</p>` : ''}
    ${x.a.length ? `<p class="nota">Cai: ${x.a.map((id) => esc(infoAssunto(id)?.a.titulo || id)).join(', ')}</p>` : ''}
    <div class="acoes-linha"><a class="btn sec mini-sec" href="#calendario/${x.i}">✏️ Mudar</a>
    <button class="btn sec mini-sec" type="button" data-apagar="${x.i}">🗑️ Apagar</button></div></article>`;
}

// Quem já abriu o link deste calendário e o que marcou como feito (pelo último relatório).
function situacao(painel) {
  const cal = painel.dados.calendario;
  const alunas = Object.values(painel.dados.alunas);
  if (!cal?.enviado || !alunas.length) return '';
  const total = itensDe(painel).filter((x) => x.t !== 'prova');
  return `<h2 class="titulo-secao">Quem já recebeu</h2><ul class="lista-simples">${alunas.map((al) => {
    const r = ultimo(al);
    const g = r.g || {};
    const feitos = total.filter((x) => g.f?.includes(x.i)).length;
    return `<li>${esc(al.nome)}: ${g.i === cal.id ? `calendário em dia ✅${total.length ? ` · ${feitos} de ${total.length} trabalhos e entregas feitos` : ''}` : '<i>ainda sem o calendário mais novo</i>'} <small>(relatório de ${dataBonita(r.d)})</small></li>`;
  }).join('')}</ul>`;
}

export function telaCalendario(painel, editar) {
  const itens = itensDe(painel);
  const atual = itens.find((x) => x.i === editar);
  const futuros = itens.filter((x) => x.d >= hoje());
  const passados = itens.filter((x) => x.d < hoje()).reverse();
  const cal = painel.dados.calendario;
  const t = painel.tela;
  t.innerHTML = `<header class="topo"><a class="voltar" href="${atual ? '#calendario' : '#inicio'}" aria-label="Voltar">←</a><h1>📅 Calendário</h1></header>
    ${atual ? '' : `<p class="nota">Cadastre as datas e mande <b>um link com o calendário inteiro</b>. Se mudar alguma coisa, mande o link de novo: ele troca o anterior.</p>
      ${cal && cal.enviado !== cal.id ? '<p class="cartao" id="falta-mandar">📤 O calendário mudou. Crie o link e mande para as alunas.</p>' : ''}
      <h2 class="titulo-secao">Próximas datas</h2>${futuros.map(linha).join('') || '<p class="nota">Nenhuma data marcada.</p>'}
      ${cal ? '<button class="btn grande" type="button" id="link-calendario">📤 Criar link do calendário</button><div id="pronto"></div>' : ''}
      ${situacao(painel)}`}
    ${formulario(atual)}
    ${!atual && passados.length ? `<details class="sobre"><summary>Datas que já passaram (${passados.length})</summary>${passados.map(linha).join('')}</details>` : ''}`;

  const f = t.querySelector('form');
  const mostrarAssuntos = () => f.querySelectorAll('[data-materia]').forEach((c) => {
    const vale = f.elements.t.value === 'prova' && c.dataset.materia === f.elements.m.value;
    c.hidden = !vale;
    c.disabled = !vale; // desligado não entra no FormData
  });
  f.addEventListener('change', mostrarAssuntos);
  mostrarAssuntos();
  f.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const d = new FormData(f);
    if (d.get('d') < hoje() && d.get('d') !== atual?.d) { f.querySelector('.aviso').textContent = 'Esta data já passou. Confira o dia e o ano.'; return; }
    const item = { i: atual?.i || Date.now().toString(36), t: d.get('t'), m: d.get('m'), d: d.get('d'), r: String(d.get('r') || '').trim(), a: d.getAll('a') };
    guardar(painel, [...itens.filter((x) => x.i !== item.i), item]);
    toast('📅 Data guardada! Lembre de mandar o link.');
    if (atual) location.hash = '#calendario'; else telaCalendario(painel);
  });
  t.querySelectorAll('[data-apagar]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.certeza) {
      guardar(painel, itens.filter((x) => x.i !== b.dataset.apagar));
      toast('🗑️ Data apagada. Lembre de mandar o link.');
      telaCalendario(painel);
      return;
    }
    b.dataset.certeza = '1';
    b.textContent = 'Apagar mesmo?';
  }));
  t.querySelector('#link-calendario')?.addEventListener('click', () => {
    cal.enviado = cal.id;
    painel.gravar();
    t.querySelector('#falta-mandar')?.remove();
    mostrarLink(t.querySelector('#pronto'), {
      titulo: '✅ Link criado!', rotulo: 'Link do calendário', texto: '🦉 Calendário de provas e trabalhos do Bora Estudar! Abra:',
      link: linkParaAluna('c', calendarioParaLink(cal, hoje())),
    });
  });
}
