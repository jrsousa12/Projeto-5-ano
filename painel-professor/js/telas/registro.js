// Quem fez o quê (#registro): as últimas mudanças nos cadastros e nas contas. Só o dono do projeto.
import { esc } from '../../../app-aluna/js/util/html.js';
import { carregar } from '../carregar.js';
import { lerEstrutura, lerEquipe, lerRegistro } from '../controle-dados.js';
import { listarCriancas } from '../turma-dados.js';

const TOPO = '<header class="topo"><a class="voltar" href="#controle" aria-label="Voltar">←</a><h1>📜 Quem fez o quê</h1></header>';
const LIMITE = 200;
const COISA = { redes: 'a rede', escolas: 'a escola', turmas: 'a turma', equipe: 'um acesso da equipe', criancas: 'o cadastro da criança', vinculos: 'a ligação de um responsável com a criança',
  aparelhos: 'um aparelho', convites: 'um código', consentimentos: 'um consentimento', contas: 'a conta' };
const FEZ = { insert: 'criou', update: 'mudou', delete: 'apagou', 'criou-conta': 'criou', 'nova-senha': 'gerou senha nova para', 'apagou-conta': 'apagou', 'trocou-senha': 'trocou a própria senha' };

export function frase(r, nomes) {
  if (r.acao === 'trocou-senha') return FEZ[r.acao];
  const nome = nomes.get(r.alvo);
  return `${FEZ[r.acao] || r.acao} ${COISA[r.tabela] || r.tabela}${nome ? ` ${nome}` : ''}`;
}

export async function telaRegistro(painel) {
  const dados = await carregar(painel, TOPO, () => Promise.all([lerRegistro(LIMITE), lerEstrutura(), lerEquipe(), listarCriancas()]), () => telaRegistro(painel));
  if (!dados) return;
  const [linhas, est, contas, criancas] = dados;
  const nomes = new Map([...est.redes, ...est.escolas, ...est.turmas].map((x) => [x.id, x.nome]));
  contas.forEach((c) => nomes.set(c.id, c.nome || c.email));
  criancas.forEach((c) => nomes.set(c.id, c.primeiro_nome));
  const quando = (t) => new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  painel.tela.innerHTML = `${TOPO}<p class="nota">As últimas ${LIMITE} mudanças. Ninguém consegue apagar esta lista pelo painel. O que já foi apagado aparece sem nome.</p>
    <ul class="registro">${linhas.map((r) => `<li><small>${esc(quando(r.quando))}</small><br><b>${esc(r.quem ? nomes.get(r.quem) || 'família ou conta apagada' : 'sistema')}</b> ${esc(frase(r, nomes))}</li>`).join('') || '<li>Nada ainda.</li>'}</ul>`;
}
