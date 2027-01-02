// Busca os dados do banco mostrando "Carregando…"; se falhar, mostra o aviso e "Tentar de novo" (ou volta ao login).
import { esc } from '../../app-aluna/js/util/html.js';
import { mensagem } from './acesso.js';

// Se a pessoa já foi para outra tela quando os dados chegam, devolve null e não desenha por cima.
export async function carregar(painel, topo, buscar, deNovo) {
  const aqui = location.hash;
  painel.tela.onclick = null;
  painel.tela.innerHTML = `${topo}<p class="carregando">🦉 Carregando…</p>`;
  try {
    const dados = await buscar();
    return location.hash === aqui && painel.dados ? dados : null;
  } catch (e) {
    if (location.hash !== aqui) return null;
    if (e.tipo === 'sessao') { painel.fechar(mensagem(e)); return null; }
    painel.tela.innerHTML = `${topo}<p class="erro-geral">${esc(mensagem(e))}</p><button class="btn grande" type="button" id="de-novo">Tentar de novo</button>`;
    painel.tela.querySelector('#de-novo').addEventListener('click', deNovo);
    return null;
  }
}
