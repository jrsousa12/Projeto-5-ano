// Reta numérica (#reta): a aluna toca no risquinho certo ou diz em que número o sapo está. Motor: motor/reta-jogo.js.
import { jogoPorRodadas } from '../rodada-jogo.js';
import { montarRodadaReta } from '../motor/reta-jogo.js';
import { opcoesJogo } from '../opcoes-jogo.js';

const fracao = (t) => (t.includes('/') ? `<span class="reta-fracao"><b>${t.replace('/', '</b><b>')}</b></span>` : t);

export function telaReta(app) {
  jogoPorRodadas(app, {
    id: 'reta', titulo: '📏 Reta numérica', cor: 'var(--matematica)', voltar: '#materia/matematica',
    instrucao: 'Primeiro descubra <strong>quanto vale cada risquinho</strong>. Depois é só contar!',
    itens: montarRodadaReta(),
    desenhar(area, item, responder) {
      const ler = item.modo === 'ler';
      const marca = (nome, k) => {
        const dentro = `<i class="reta-risco"></i><span class="reta-numero">${item.escritos.includes(k) ? fracao(nome) : ''}</span>`;
        return ler ? `<span class="reta-ponto" data-k="${k}">${dentro}</span>`
          : `<button type="button" class="reta-ponto" data-k="${k}" aria-label="${item.escritos.includes(k) ? `Número ${nome}` : `Risquinho ${k + 1}`}">${dentro}</button>`;
      };
      area.innerHTML = `<p class="pergunta-jogo">${item.pergunta}</p>
        <div class="reta-area" style="--marcas:${item.nomes.length}"><div class="reta-ceu">${item.sapo === null ? '' : '<span class="reta-sapo">🐸</span>'}</div>
        <div class="reta-linha">${item.nomes.map(marca).join('')}</div></div><div class="reta-opcoes"></div>`;
      const sapo = area.querySelector('.reta-sapo');
      const mover = (k) => { if (sapo) sapo.style.left = `${((k + 0.5) / item.nomes.length) * 100}%`; };
      mover(item.sapo);
      const mostrarCerta = () => {
        const p = area.querySelector(`[data-k="${item.certa}"]`);
        p.classList.add('certa');
        p.querySelector('.reta-numero').innerHTML = fracao(item.nomes[item.certa]);
        mover(item.certa);
      };
      if (ler) {
        opcoesJogo(area.querySelector('.reta-opcoes'), item.opcoes, item.certa, (certa) => { mostrarCerta(); responder(certa, item.explica); }, (k) => item.nomes[k]);
        return;
      }
      area.querySelectorAll('.reta-ponto').forEach((b) => b.addEventListener('click', () => {
        area.querySelectorAll('.reta-ponto').forEach((x) => { x.disabled = true; });
        const k = Number(b.dataset.k);
        if (k !== item.certa) { b.classList.add('errada'); b.querySelector('.reta-numero').innerHTML = fracao(item.nomes[k]); }
        mostrarCerta();
        responder(k === item.certa, k === item.certa ? item.explica : `Você tocou no ${item.nomes[k]}. ${item.explica}`);
      }));
    },
  });
}
