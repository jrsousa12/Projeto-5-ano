// Dados do painel de controle (só o dono do projeto). Quem barra é o banco (banco/04) e a função "equipe" (banco/funcoes).
import { nuvem, mensagem } from './acesso.js';

export const PAPEIS = { professor: 'Professor(a) da turma', escola: 'Coordenação da escola', rede: 'Coordenação da rede (Semed)' };
export const ACIMA = { escolas: 'rede_id', turmas: 'escola_id' };

export async function lerEstrutura() {
  const [redes, escolas, turmas] = await Promise.all([
    nuvem.ler('redes?select=id,nome&order=nome'), nuvem.ler('escolas?select=id,nome,rede_id&order=nome'),
    nuvem.ler('turmas?select=id,nome,ano,escola_id,criancas(id)&order=ano.desc,nome')]);
  return { redes, escolas, turmas };
}
export const criarLugar = (tabela, campos) => nuvem.inserir(tabela, campos);
export const mudarLugar = (tabela, id, campos) => nuvem.mudar(`${tabela}?id=eq.${id}`, campos);
export const apagarLugar = (tabela, id) => nuvem.apagar(`${tabela}?id=eq.${id}`);

// Onde cada papel pode ser ligado: [id, texto].
export function alvos(papel, { redes, escolas, turmas }) {
  const escola = (id) => escolas.find((e) => e.id === id)?.nome || '';
  if (papel === 'professor') return turmas.map((t) => [t.id, `${t.nome} · ${escola(t.escola_id)} · ${t.ano}`]);
  return (papel === 'escola' ? escolas : redes).map((x) => [x.id, x.nome]);
}
const COLUNA = { professor: 'turma_id', escola: 'escola_id', rede: 'rede_id' };
export const nomeDoAlvo = (acesso, estrutura) => alvos(acesso.papel, estrutura).find(([id]) => id === acesso[COLUNA[acesso.papel]])?.[1] || '?';

export async function lerEquipe() {
  const [contas, acessos] = await Promise.all([nuvem.servidor('equipe', { acao: 'listar' }), nuvem.ler('equipe?select=id,usuario_id,papel,turma_id,escola_id,rede_id')]);
  return contas.map((c) => ({ ...c, acessos: acessos.filter((a) => a.usuario_id === c.id) }))
    .sort((a, b) => b.controle - a.controle || (a.nome || a.email).localeCompare(b.nome || b.email));
}
export const darAcesso = (usuario, papel, alvo) => nuvem.inserir('equipe', { usuario_id: usuario, papel, [COLUNA[papel]]: alvo });
export const retirarAcesso = (id) => nuvem.apagar(`equipe?id=eq.${id}`);
export const criarConta = (nome, email) => nuvem.servidor('equipe', { acao: 'criar', nome, email });
export const novaSenha = (id) => nuvem.servidor('equipe', { acao: 'nova-senha', id });
export const apagarConta = (id) => nuvem.servidor('equipe', { acao: 'apagar', id });

export const lerRegistro = (limite) => nuvem.ler(`registro?select=quando,quem,acao,tabela,alvo&order=id.desc&limit=${limite}`);

export function explicar(e) {
  if (['23503', '23001'].includes(e.codigo)) return 'Ainda há coisas ligadas aqui. Apague primeiro o que está dentro (escolas, turmas ou crianças).';
  if (e.codigo === '23505') return 'Esta pessoa já tem esse acesso.';
  if (e.codigo === '23514') return 'Confira o que foi digitado: nome curto e ano com 4 números.';
  // Recusas da função "equipe" já vêm escritas em português.
  if (e.tipo === 'banco' && !e.codigo && !/^erro \d/.test(e.message)) return `Não deu: ${e.message}.`;
  return mensagem(e);
}
