// Caixa com formulário, para cadastrar, mudar nome e confirmar com senha.
// campos: [{ id, rotulo, tipo?, valor?, opcoes?: [[valor, texto]], max?, dica?, opcional? }]
// aoEnviar(valores) grava; se der erro, a mensagem aparece na caixa e nada se perde. Promessa: o que aoEnviar devolveu, ou null se desistiu.
import { esc } from '../../app-aluna/js/util/html.js';

function campo(c) {
  const id = `cx-${esc(c.id)}`;
  const entrada = c.opcoes
    ? `<select id="${id}" required>${c.opcoes.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>`
    : `<input id="${id}" type="${c.tipo || 'text'}" value="${esc(c.valor ?? '')}" maxlength="${c.max || 80}" autocomplete="${c.tipo === 'password' ? 'current-password' : 'off'}" ${c.opcional ? '' : 'required'}>`;
  return `<label for="${id}">${esc(c.rotulo)}</label>${entrada}${c.dica ? `<small>${esc(c.dica)}</small>` : ''}`;
}

export function abrirCaixa({ titulo, texto = '', campos, sim, mensagem, aoEnviar }) {
  return new Promise((resolve) => {
    const d = document.createElement('dialog');
    d.className = 'dialogo';
    d.setAttribute('aria-labelledby', 'cx-titulo');
    d.innerHTML = `<form class="turma-form"><h2 id="cx-titulo">${esc(titulo)}</h2>${texto ? `<p>${esc(texto)}</p>` : ''}
      ${campos.map(campo).join('')}<p class="aviso" role="alert"></p>
      <div class="dialogo-acoes"><button class="btn sec" type="button" data-nao>Cancelar</button><button class="btn" type="submit">${esc(sim)}</button></div></form>`;
    const fechar = (r) => { d.remove(); resolve(r); };
    d.addEventListener('cancel', () => fechar(null));
    d.querySelector('[data-nao]').addEventListener('click', () => fechar(null));
    d.querySelector('form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const botao = d.querySelector('[type="submit"]');
      botao.disabled = true;
      d.querySelector('.aviso').textContent = '';
      const valores = Object.fromEntries(campos.map((c) => { const v = d.querySelector(`#cx-${c.id}`).value; return [c.id, c.tipo === 'password' ? v : v.trim()]; }));
      try { fechar(await aoEnviar(valores) ?? true); } catch (e) {
        d.querySelector('.aviso').textContent = mensagem(e);
        d.querySelectorAll('input[type="password"]').forEach((x) => { x.value = ''; });
        botao.disabled = false;
      }
    });
    document.body.append(d);
    d.showModal();
  });
}
