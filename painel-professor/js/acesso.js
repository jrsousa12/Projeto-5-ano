// Entrada no painel: e-mail e senha no banco (Supabase), no lugar do antigo PIN.
// O aparelho lembra o login até "Sair" e abre sem internet; o acesso é reconferido no banco sempre que dá.
import { criarCliente, ErroNuvem } from '../../app-aluna/js/nuvem/cliente.js';

const ACESSO = 'painel-acesso';
const RECONFERIR = 10 * 60000; // com internet, pergunta ao banco a cada 10 minutos de uso
const SEM_CONFERIR = 30 * 86400000; // sem internet, abre por até 30 dias

export const nuvem = criarCliente({ guarda: localStorage, chaveSessao: 'painel-nuvem' });

const ler = () => { try { return JSON.parse(localStorage.getItem(ACESSO) || 'null'); } catch { return null; } };

// { uid, controle, professor, visto } de quem está dentro, ou null.
export function acesso() {
  const a = ler();
  return a && nuvem.entrou() && a.uid === nuvem.usuario() && Date.now() - a.visto < SEM_CONFERIR ? a : null;
}

// Controle = dono do projeto. Professor = tem turma na equipe. (A tela só esconde botões: quem barra é o banco.)
async function buscarAcesso() {
  const uid = nuvem.usuario();
  const [perfil, equipe] = await Promise.all([
    nuvem.ler(`perfis?select=papel&id=eq.${uid}`), nuvem.ler(`equipe?select=papel&usuario_id=eq.${uid}`)]);
  const a = { uid, controle: perfil[0]?.papel === 'controle', professor: equipe.some((x) => x.papel === 'professor'), visto: Date.now() };
  if (!a.controle && !a.professor) {
    await sair();
    throw new ErroNuvem('entrada', equipe.length ? 'em-construcao' : 'sem-acesso');
  }
  localStorage.setItem(ACESSO, JSON.stringify(a));
}

export async function entrar(email, senha) {
  await nuvem.entrar(email, senha);
  await buscarAcesso();
}

export async function trocarSenha(atual, nova) {
  const email = nuvem.email();
  await nuvem.confirmarSenha(atual);
  await nuvem.servidor('equipe', { acao: 'minha-senha', nova });
  await nuvem.entrar(email, nova); // a troca derruba as sessões antigas, em todos os aparelhos
}

export async function sair() {
  localStorage.removeItem(ACESSO);
  await nuvem.sair();
}

// Devolve '' se está tudo certo (ou sem internet) ou o aviso de por que a pessoa saiu.
export async function reconferir() {
  if (Date.now() - (ler()?.visto || 0) < RECONFERIR) return '';
  try { await buscarAcesso(); return ''; } catch (e) {
    if (e.tipo !== 'sessao' && !['sem-acesso', 'em-construcao'].includes(e.message)) return '';
    localStorage.removeItem(ACESSO);
    return mensagem(e);
  }
}

export function mensagem(erro) {
  if (erro.message === 'sem-acesso') return 'Esta conta não tem acesso ao painel. Fale com o responsável pelo projeto.';
  if (erro.message === 'em-construcao') return 'Sua conta está certa, mas o painel da coordenação ainda está em construção.';
  if (/not confirmed/i.test(erro.message)) return 'Essa conta ainda não está confirmada. Fale com o responsável pelo projeto.';
  if (erro.tipo === 'entrada') return 'E-mail ou senha não conferem.';
  if (erro.tipo === 'sessao') return 'Sua entrada venceu. Entre de novo.';
  if (erro.tipo === 'rede') return 'Não consegui falar com o banco. Confira a internet e tente de novo.';
  return 'O banco recusou o pedido. Tente de novo.';
}
