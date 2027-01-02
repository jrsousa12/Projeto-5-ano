// Crianças, aparelhos e códigos no banco (telas/turma.js). Só o professor passa pelas regras de banco/.
import { criarCliente, ErroNuvem } from '../../app-aluna/js/nuvem/cliente.js';

export const nuvem = criarCliente({ guarda: sessionStorage, chaveSessao: 'painel-nuvem' });

// Controle (dono do projeto) cadastra; professor só gera códigos e desliga aparelhos da própria turma.
export async function souControle() {
  const perfil = await nuvem.ler(`perfis?select=papel&id=eq.${nuvem.usuario()}`);
  return perfil?.[0]?.papel === 'controle';
}

export async function entrarEquipe(email, senha) {
  await nuvem.entrar(email, senha);
  const professor = async () => (await nuvem.ler(`equipe?select=id&papel=eq.professor&usuario_id=eq.${nuvem.usuario()}`)).length > 0;
  if (!await souControle() && !await professor()) {
    await nuvem.sair();
    throw new ErroNuvem('entrada', 'sem-acesso');
  }
}

const CAMPOS = 'id,primeiro_nome,apelido,turmas(nome),aparelhos(usuario_id,desligado_em),vinculos(responsavel_id),consentimentos(cancelado_em)';
export const listarTurmas = () => nuvem.ler('turmas?select=id,nome,ano,escolas(nome)&order=nome');
export const listarCriancas = () => nuvem.ler(`criancas?select=${CAMPOS}&order=primeiro_nome`);

// Só o primeiro nome vai para o banco, mesmo que digitem o nome inteiro.
export const soPrimeiroNome = (nome) => String(nome).trim().split(/\s+/)[0].slice(0, 30);
export const cadastrar = (turma, nome, apelido) => nuvem.inserir('criancas', { turma_id: turma, primeiro_nome: soPrimeiroNome(nome), apelido: apelido.trim() || null });
export const apagarCrianca = (id) => nuvem.apagar(`criancas?id=eq.${id}`);
export const gerarCodigo = (id, tipo) => nuvem.funcao('criar_convite', { p_crianca: id, p_tipo: tipo });
export const desligarAparelhos = (id) => nuvem.mudar(`aparelhos?crianca_id=eq.${id}&desligado_em=is.null`, { desligado_em: new Date().toISOString() });

export const codigoBonito = (c) => `${c.slice(0, 4)}-${c.slice(4)}`;

export function mensagem(erro) {
  if (erro.message === 'sem-acesso') return 'Esta conta não tem acesso ao painel.';
  if (/not confirmed/i.test(erro.message)) return 'Essa conta ainda não está confirmada. No Supabase, confirme o e-mail do usuário.';
  if (erro.tipo === 'entrada') return 'E-mail ou senha não conferem.';
  if (erro.tipo === 'sessao') return 'Sua entrada venceu. Entre de novo.';
  if (erro.tipo === 'rede') return 'Não consegui falar com o banco. Confira a internet. Se o projeto estiver pausado, toque em "Resume project" no painel do Supabase.';
  return 'O banco recusou o pedido. Tente de novo.';
}
