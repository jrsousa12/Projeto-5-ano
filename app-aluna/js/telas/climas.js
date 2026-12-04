// Mapa dos climas do Brasil (#climas): toca numa região e vê o clima. #climas/quiz: "toque no clima X".
import { esc } from '../util/html.js';
import { clauFala } from '../clau.js';
import { disponivel } from '../conteudo.js';
import { cabecalho } from '../comum.js';
import { CLIMAS, CONTORNO, clima, pontosDe, montarQuizClimas } from '../motor/climas.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { botaoOuvir, calar } from '../voz.js';

export const ASSUNTO_CLIMAS = 'ge-climas-brasil';
const COR = 'var(--geografia)';

function mapaSvg() {
  const zonas = CLIMAS.map((c) => `<polygon class="zona" data-clima="${c.id}" fill="${c.cor}" points="${pontosDe(c.area)}" tabindex="0" role="button" aria-label="${esc(c.nome)}"/>`).join('');
  // Contorno do Brasil do projeto Biomas-Brasileiros; Linha do Equador na latitude 0 (y 55).
  return `<svg class="mapa-brasil" viewBox="0 0 400 365" width="320" height="292" role="group" aria-label="Mapa dos climas do Brasil">
    <defs><clipPath id="contorno-br"><polygon points="${CONTORNO}"/></clipPath></defs>
    <g clip-path="url(#contorno-br)">${zonas}</g>
    <polygon points="${CONTORNO}" fill="none" stroke="#222f5c" stroke-width="2" stroke-linejoin="round" pointer-events="none"/>
    <path d="M0 55.1 H400" stroke="#222f5c" stroke-dasharray="5 5" stroke-width="1.2" pointer-events="none"/>
    <text x="396" y="49" text-anchor="end" font-size="12" fill="#222f5c">Linha do Equador</text></svg>`;
}

const legenda = () => `<ul class="legenda-climas">${CLIMAS.map((c) => `<li><button type="button" data-clima="${c.id}"><i style="background:${c.cor}"></i>${esc(c.nome)}</button></li>`).join('')}</ul>`;

function ligarZonas(raiz, aoTocar) {
  raiz.querySelectorAll('[data-clima]').forEach((z) => {
    z.addEventListener('click', () => aoTocar(z.dataset.clima));
    z.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); aoTocar(z.dataset.clima); } });
  });
}

function explorar(app) {
  app.tela.innerHTML = `${cabecalho('🗺️ Mapa dos climas', '#materia/geografia', COR)}
    <section class="climas" style="--cor:${COR}">
      ${clauFala('Toque numa região do mapa (ou no nome do clima) para ver como é o clima lá!', 'feliz', 64)}
      <div class="mapa-caixa">${mapaSvg()}</div>${legenda()}
      <div class="ficha-clima" aria-live="polite"></div>
      <a class="btn grande" href="#climas/quiz">🎯 Desafio do mapa</a>
      <p class="nota">Mapa simplificado: as fronteiras entre os climas são aproximadas.</p></section>`;
  ligarZonas(app.tela, (id) => {
    calar();
    const c = clima(id);
    app.tela.querySelectorAll('.zona').forEach((z) => z.classList.toggle('escolhida', z.dataset.clima === id));
    app.tela.querySelector('.ficha-clima').innerHTML = `<article class="cartao-clima" style="--clima:${c.cor}">
      <h2>${esc(c.nome)}</h2><p>📍 <strong>Onde:</strong> ${esc(c.onde)}</p><p>🌡️ <strong>Temperatura:</strong> ${esc(c.tempo)}</p>
      <p>🌧️ <strong>Chuvas:</strong> ${esc(c.chuva)}</p><p>🏙️ <strong>Exemplo:</strong> ${esc(c.exemplo)}</p>
      ${botaoOuvir(`Clima ${c.nome}. Onde: ${c.onde} Temperatura: ${c.tempo} Chuvas: ${c.chuva}`)}</article>`;
  });
}

function quiz(app) {
  jogoPorRodadas(app, {
    id: 'climas', titulo: '🎯 Desafio do mapa', cor: COR, voltar: '#climas',
    instrucao: 'Eu digo o nome do clima e você <strong>toca no lugar certo</strong> do mapa!',
    itens: montarQuizClimas(),
    desenhar(area, alvo, responder) {
      const c = clima(alvo);
      area.innerHTML = `<p class="pergunta-jogo">Onde fica o clima <strong>${esc(c.nome)}</strong>?</p><div class="mapa-caixa">${mapaSvg()}</div>`;
      ligarZonas(area, (id) => {
        area.querySelectorAll('.zona').forEach((z) => z.classList.toggle('escolhida', z.dataset.clima === alvo));
        responder(id === alvo, `${esc(c.nome)}: ${esc(c.onde)} ${esc(c.chuva)}`);
        area.querySelector('svg').classList.add('travada');
      });
    },
  });
}

export function telaClimas(app, modo) {
  if (!disponivel(ASSUNTO_CLIMAS)) { location.hash = '#inicio'; return; }
  if (modo === 'quiz') quiz(app); else explorar(app);
}
