// Escolher o bichinho e dar o nome: usado nas boas-vindas e no Perfil.
import { esc } from './util/html.js';
import { bicho } from './clau.js';
import { BICHOS, NOME_MAXIMO, montarMascote } from './motor/mascote.js';

// m: escolha de agora ({ bicho, nome }). O nome padrão fica só como sugestão no campo.
export function escolhaHtml(m) {
  const nome = m.nome === BICHOS[m.bicho].padrao ? '' : m.nome;
  const opcoes = Object.entries(BICHOS).map(([id, b]) => `<label class="bicho"><input type="radio" name="bicho" value="${id}" ${id === m.bicho ? 'checked' : ''}>
    <span>${bicho(id, 'feliz', 84, 'laco')}<strong>${b.rotulo}</strong></span></label>`).join('');
  return `<fieldset class="escolha-bicho"><legend>Quem vai estudar com você?</legend><div class="bichos">${opcoes}</div></fieldset>
    <label for="nome-bicho">Qual nome você dá ao seu mascotinho?</label>
    <input id="nome-bicho" name="nome-bicho" data-sem-nome maxlength="${NOME_MAXIMO}" autocomplete="off" value="${esc(nome)}" placeholder="${BICHOS[m.bicho].padrao}">`;
}

export function ligarEscolha(form) {
  form.querySelectorAll('[name="bicho"]').forEach((r) => r.addEventListener('change', () => {
    form.querySelector('#nome-bicho').placeholder = BICHOS[r.value].padrao;
  }));
}

export const lerEscolha = (form) => montarMascote(form.querySelector('[name="bicho"]:checked')?.value, form.querySelector('#nome-bicho').value);
