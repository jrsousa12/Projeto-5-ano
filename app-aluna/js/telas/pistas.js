// Jogo de pistas "Qual é?" (#pistas/clima e #pistas/animal): a 1ª pista aparece, "🔎 Mais uma pista" mostra
// a seguinte (até 3) e a aluna responde uma vez por rodada. Motor e fichas: motor/pistas.js.
import { esc } from '../util/html.js';
import { disponivel } from '../conteudo.js';
import { jogoPorRodadas } from '../rodada-jogo.js';
import { JOGOS_PISTAS, montarRodadaPistas } from '../motor/pistas.js';

export function telaPistas(app, tipo = '') {
  const j = JOGOS_PISTAS[tipo];
  if (!j || !j.precisa.some(disponivel)) { location.hash = '#inicio'; return; }
  const cor = `var(--${j.materia})`;
  jogoPorRodadas(app, {
    id: `pistas-${tipo}`, titulo: j.titulo, cor, voltar: `#materia/${j.materia}`, instrucao: j.instrucao,
    itens: montarRodadaPistas(tipo),
    desenhar(area, item, responder) {
      let vistas = 1;
      const pistasHtml = () => item.pistas.slice(0, vistas).map((p, k) => `<li><b>Pista ${k + 1}:</b> ${esc(p)}</li>`).join('');
      area.innerHTML = `<ol class="pistas">${pistasHtml()}</ol>
        <button class="btn sec mais-pista" type="button">🔎 Mais uma pista</button>
        <div class="pistas-opcoes">${item.opcoes.map((o, i) => `<button class="opcao" type="button" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
      const mais = area.querySelector('.mais-pista');
      mais.addEventListener('click', () => {
        vistas++;
        area.querySelector('.pistas').innerHTML = pistasHtml();
        if (vistas >= item.pistas.length) mais.remove();
      });
      area.querySelectorAll('.pistas-opcoes .opcao').forEach((b) => b.addEventListener('click', () => {
        const certa = item.opcoes[Number(b.dataset.i)] === item.resposta;
        area.querySelectorAll('.pistas-opcoes .opcao').forEach((x) => {
          x.disabled = true;
          if (item.opcoes[Number(x.dataset.i)] === item.resposta) x.classList.add('certa');
        });
        if (!certa) b.classList.add('errada');
        area.querySelector('.mais-pista')?.remove();
        const usadas = vistas;
        vistas = item.pistas.length;
        area.querySelector('.pistas').innerHTML = pistasHtml();
        responder(certa, certa
          ? `<strong>${esc(item.resposta)}</strong>, com ${usadas} ${usadas === 1 ? 'pista' : 'pistas'}! 🕵️`
          : `Era <strong>${esc(item.resposta)}</strong>. Releia as 3 pistas acima.`);
      }));
    },
  });
}
