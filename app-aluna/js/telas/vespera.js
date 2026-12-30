// Plano da véspera (#vespera/<matéria>): os 4 passos em sequência guiada, com o próximo em destaque.
// Resumão da matéria (#resumao/<matéria>): resumão e "fique de olho" de cada assunto da prova.
import { esc, md } from '../util/html.js';
import { hoje, diasEntre, dataBonita } from '../util/datas.js';
import { clauFala } from '../clau.js';
import { materia, assunto } from '../conteudo.js';
import { assuntosMarcados } from '../grupos.js';
import { cabecalho, barra } from '../comum.js';
import { PASSOS_VESPERA, situacaoVespera, marcarVespera } from '../motor/vespera.js';
import { festejar } from '../festa.js';

const ROTA_PASSO = { resumao: 'resumao', relampago: 'relampago', simulado: 'simuladocurto', chefao: 'chefao' };

export function telaVespera(app, mid) {
  const m = materia(mid);
  if (!m || !assuntosMarcados(mid).length) { location.hash = '#inicio'; return; }
  const cor = `var(--${m.id})`;
  const s = situacaoVespera(app.estado, mid, hoje());
  const n = m.prova ? diasEntre(hoje(), m.prova) : null;
  const quando = n === 0 ? 'A prova é <strong>hoje</strong>' : n === 1 ? 'A prova é <strong>amanhã</strong>' : m.prova ? `Prova em ${dataBonita(m.prova)}` : '';
  const fala = s.pronto
    ? `<strong>Plano completo!</strong> Você está prontíssima para ${esc(m.nome)}. Agora descanse, durma cedo e confie em você! 🌙`
    : `${quando}. Vamos revisar em <strong>${s.total} passos</strong>, um de cada vez. Eu te guio! 🦉`;
  if (s.pronto) festejar();
  const passos = PASSOS_VESPERA.map((p, i) => {
    const feito = s.passos[p.id];
    const agora = s.proximo === p.id;
    return `<li class="passo-vespera ${feito ? 'feito' : ''} ${agora ? 'agora' : ''}">
      <a href="#${ROTA_PASSO[p.id]}/${mid}"><span class="n">${feito ? '✅' : i + 1}</span>
      <span class="txt"><strong>${p.icone} ${p.titulo}</strong><small>${p.desc}</small></span>${agora ? '<span class="vai">Começar →</span>' : ''}</a></li>`;
  }).join('');
  app.tela.innerHTML = `${cabecalho(`🌙 Plano da véspera: ${m.nome}`, '#inicio', cor)}
    <section class="vespera" style="--cor:${cor}">
      ${clauFala(fala, s.pronto ? 'festa' : 'lendo', 90)}
      <div class="placar"><span>${s.feitos} de ${s.total} passos</span></div>${barra(s.feitos / s.total)}
      <ol class="passos-vespera">${passos}</ol></section>`;
}

export async function telaResumaoMateria(app, mid) {
  const m = materia(mid);
  const aids = m ? assuntosMarcados(mid) : [];
  if (!aids.length) { location.hash = '#inicio'; return; }
  const cor = `var(--${m.id})`;
  const lista = await Promise.all(aids.map(assunto));
  app.tela.innerHTML = `${cabecalho(`📖 Resumão: ${m.nome}`, `#vespera/${mid}`, cor)}
    <section class="resumao-materia" style="--cor:${cor}">
      ${clauFala('Leia com calma. São só os pontos mais importantes de cada assunto!', 'lendo', 64)}
      ${lista.map((a) => `<article class="cartao-resumo"><h2>${esc(a.titulo)}</h2>
        <ul>${a.resumao.map((r) => `<li>${md(r)}</li>`).join('')}</ul>
        ${a.fiqueDeOlho?.length ? `<p class="olho"><span>💡 <strong>Fique de olho:</strong> ${md(a.fiqueDeOlho[0])}</span></p>` : ''}</article>`).join('')}
      <button class="btn grande" type="button" data-li>✅ Li o resumão!</button></section>`;
  app.tela.querySelector('[data-li]').addEventListener('click', () => {
    marcarVespera(app.estado, mid, hoje(), 'resumao');
    app.salvar();
    location.hash = `#vespera/${mid}`;
  });
}
