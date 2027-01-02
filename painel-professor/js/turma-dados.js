// Crianças, aparelhos e códigos no banco (telas/turma.js). Só o professor passa pelas regras de banco/.
import { criarCliente, ErroNuvem } from '../../app-aluna/js/nuvem/cliente.js';

export const nuvem = criarCliente({ guarda: sessionStorage, chaveSessao: 'painel-nuvem' });

export async function entrarProfessor(email, senha) {
  await nuvem.entrar(email, senha);
  const perfil = await nuvem.ler(`perfis?select=papel&id=eq.${nuvem.usuario()}`);
  if (perfil?.[0]?.papel !== 'professor') {
    await nuvem.sair();
    throw new ErroNuvem('entrada', 'nao-professor');
  }
}

const CAMPOS = 'id,primeiro_nome,apelido,aparelhos(usuario_id,desligado_em),vinculos(responsavel_id),consentimentos(cancelado_em)';
export const listarCriancas = () => nuvem.ler(`criancas?select=${CAMPOS}&order=primeiro_nome`);

// Só o primeiro nome vai para o banco, mesmo que digitem o nome inteiro.
export const soPrimeiroNome = (nome) => String(nome).trim().split(/\s+/)[0].slice(0, 30);
export const cadastrar = (nome, apelido) => nuvem.inserir('criancas', { primeiro_nome: soPrimeiroNome(nome), apelido: apelido.trim() || null });
export const apagarCrianca = (id) => nuvem.apagar(`criancas?id=eq.${id}`);
export const gerarCodigo = (id, tipo) => nuvem.funcao('criar_convite', { p_crianca: id, p_tipo: tipo });
export const desligarAparelhos = (id) => nuvem.mudar(`aparelhos?crianca_id=eq.${id}&desligado_em=is.null`, { desligado_em: new Date().toISOString() });

export const codigoBonito = (c) => `${c.slice(0, 4)}-${c.slice(4)}`;

export function mensagem(erro) {
  if (erro.message === 'nao-professor') return 'Esta conta não é de professor.';
  if (/not confirmed/i.test(erro.message)) return 'Essa conta ainda não está confirmada. No Supabase, confirme o e-mail do usuário.';
  if (erro.tipo === 'entrada') return 'E-mail ou senha não conferem.';
  if (erro.tipo === 'sessao') return 'Sua entrada venceu. Entre de novo.';
  if (erro.tipo === 'rede') return 'Não consegui falar com o banco. Confira a internet. Se o projeto estiver pausado, toque em "Resume project" no painel do Supabase.';
  return 'O banco recusou o pedido. Tente de novo.';
}
