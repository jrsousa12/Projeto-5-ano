// Ao tocar em "←" no meio de uma rodada, pergunta com carinho antes de sair.
// A rodada já fica guardada (clau-rodada): sair não perde nada, e ela continua de onde parou.
import { perguntar } from './dialogo.js';

// emAndamento(): true quando já respondeu algo e ainda não terminou.
export function ligarSaida(tela, emAndamento) {
  const voltar = tela.querySelector('.topo .voltar');
  if (!voltar) return;
  voltar.addEventListener('click', async (ev) => {
    if (!emAndamento()) return;
    ev.preventDefault();
    const sair = await perguntar({
      titulo: 'Quer sair agora?',
      texto: 'Eu guardo onde você parou e, quando voltar, você continua daqui. 🦉',
      sim: 'Sair e continuar depois', nao: 'Ficar aqui',
    });
    if (sair) location.hash = voltar.getAttribute('href');
  });
}
