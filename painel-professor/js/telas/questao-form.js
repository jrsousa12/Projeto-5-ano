// Formulário de questão do professor (múltipla escolha ou V/F). Desenha, preenche a partir de um modelo e lê.
import { esc } from '../../../app-aluna/js/util/html.js';
import { questaoProfValida, MAX_ALTERNATIVAS } from '../../../app-aluna/js/motor/ajustes-professor.js';

const campo = (rotulo, html) => `<label>${rotulo}${html}</label>`;
const texto = (nome, valor = '', extra = '') => `<textarea name="${nome}" rows="2" ${extra}>${esc(valor)}</textarea>`;

// q: questão a preencher (modelo ou edição). habilidades: códigos do assunto.
export function formQuestaoHtml(q, habilidades) {
  const tipo = q?.tipo === 'vf' ? 'vf' : 'multipla';
  const alts = q?.alternativas || [];
  return `<form class="form-tarefa form-questao" data-tipo="${tipo}">
    ${campo('Tipo', `<select name="tipo"><option value="multipla" ${tipo === 'multipla' ? 'selected' : ''}>Múltipla escolha</option>
      <option value="vf" ${tipo === 'vf' ? 'selected' : ''}>Verdadeiro ou falso</option></select>`)}
    <div class="so-multipla">
      ${campo('Pergunta', texto('enunciado', q?.enunciado))}
      ${campo('✅ Resposta certa', `<input name="alt" value="${esc(alts[0] || '')}">`)}
      ${Array.from({ length: MAX_ALTERNATIVAS - 1 }, (_, i) => campo(`✖️ Errada ${i + 1}${i ? ' (opcional)' : ''}`, `<input name="alt" value="${esc(alts[i + 1] || '')}">`)).join('')}
      <p class="nota">O app mistura as alternativas para a aluna.</p>
    </div>
    <div class="so-vf">
      ${campo('Afirmação', texto('afirmacao', q?.afirmacao))}
      ${campo('A afirmação é', `<select name="resposta"><option value="v" ${q?.resposta !== false ? 'selected' : ''}>Verdadeira</option>
        <option value="f" ${q?.resposta === false ? 'selected' : ''}>Falsa</option></select>`)}
    </div>
    ${campo('Explicação (aparece depois de responder)', texto('explicacao', q?.explicacao))}
    ${campo('Dica (opcional)', `<input name="dica" value="${esc(q?.dica || '')}">`)}
    <div class="acoes-linha">
      ${campo('Nível', `<select name="nivel">${[1, 2, 3].map((n) => `<option value="${n}" ${q?.nivel === n ? 'selected' : ''}>${n}${['', ' (fácil)', ' (médio)', ' (desafio)'][n]}</option>`).join('')}</select>`)}
      ${campo('Habilidade', `<select name="habilidade">${habilidades.map((h) => `<option ${q?.habilidade === h ? 'selected' : ''}>${h}</option>`).join('')}</select>`)}
    </div>
    <p class="aviso" role="alert"></p>
    <button class="btn grande" type="submit">💾 Guardar questão</button>
  </form>`;
}

// Mostra só os campos do tipo escolhido.
export function ligarForm(form) {
  const sel = form.querySelector('[name="tipo"]');
  sel.addEventListener('change', () => { form.dataset.tipo = sel.value; });
}

// Lê o formulário → { q } (questão pronta) ou { erro }.
export function lerForm(form, base) {
  const f = new FormData(form);
  const v = (n) => String(f.get(n) || '').trim();
  const q = { id: base.id, assunto: base.assunto, tipo: v('tipo'), habilidade: v('habilidade'), nivel: Number(v('nivel')), explicacao: v('explicacao') };
  if (v('dica')) q.dica = v('dica');
  if (q.tipo === 'vf') { q.afirmacao = v('afirmacao'); q.resposta = v('resposta') === 'v'; } else {
    q.enunciado = v('enunciado');
    q.alternativas = f.getAll('alt').map((x) => String(x).trim()).filter(Boolean);
  }
  if (questaoProfValida(q)) return { q };
  if (!q.explicacao) return { erro: 'Escreva a explicação.' };
  if (q.tipo === 'vf') return { erro: 'Escreva a afirmação.' };
  if (!q.enunciado) return { erro: 'Escreva a pergunta.' };
  if (q.alternativas.length < 2) return { erro: 'Escreva a resposta certa e pelo menos uma errada.' };
  return { erro: 'Há alternativas repetidas.' };
}

// Questão do arquivo → modelo para o formulário (lacuna vira múltipla escolha).
// Com texto de leitura ou figura não serve: o formulário não os guarda, e a pergunta chegaria à aluna sem eles.
export function modeloDe(q) {
  if (q.texto || q.figura) return null;
  if (q.tipo === 'vf') return { tipo: 'vf', afirmacao: q.afirmacao, resposta: q.resposta, explicacao: q.explicacao, nivel: q.nivel, habilidade: q.habilidade, dica: q.dica };
  if (q.tipo === 'multipla' || q.tipo === 'lacuna') {
    return { tipo: 'multipla', enunciado: q.enunciado, alternativas: q.alternativas.slice(0, MAX_ALTERNATIVAS), explicacao: q.explicacao, nivel: q.nivel, habilidade: q.habilidade, dica: q.dica };
  }
  return null;
}
