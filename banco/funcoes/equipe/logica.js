// Regras da função "equipe". Sem dependências, para testar também no Node (tests/funcao-equipe.test.js).
// Os acessos (tabela equipe) NÃO são gravados aqui: o painel grava com o login do dono, e as regras do banco conferem.
const SENHA_RECENTE = 10 * 60; // segundos desde que a pessoa digitou a própria senha
const LETRAS = 'abcdefghjkmnpqrstuvwxyz23456789'; // sem o/0, i/l/1
const ID = /^[0-9a-f-]{36}$/;
const CORS = {
  'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
};

class Recusa extends Error { constructor(mensagem, status = 403) { super(mensagem); this.status = status; } }

const responder = (dados, status = 200) => new Response(JSON.stringify(dados), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

export function senhaProvisoria() {
  let s = '';
  while (s.length < 12) {
    const n = crypto.getRandomValues(new Uint8Array(1))[0];
    if (n < 248) s += LETRAS[n % 31]; // 248 = 8 × 31: todas as letras com a mesma chance
  }
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
}

// Quando a pessoa digitou a senha (o token já foi conferido pelo Auth antes desta leitura).
function horaDaSenha(token) {
  const corpo = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
  return Math.max(0, ...(corpo.amr || []).filter((a) => a.method === 'password').map((a) => a.timestamp));
}

export async function tratar(req, { url, secreta, buscar = fetch, agora = () => Date.now() }) {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });

  async function pedir(caminho, { method = 'GET', corpo, token = secreta } = {}) {
    const r = await buscar(url + caminho, {
      method, headers: { apikey: secreta, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
    });
    const texto = await r.text();
    let dados = null;
    try { dados = texto ? JSON.parse(texto) : null; } catch { /* não é JSON */ }
    return { ok: r.ok, status: r.status, dados };
  }
  const exigir = (r, oque) => { if (!r.ok) throw new Recusa(`${oque}: ${r.dados?.msg || r.dados?.message || r.status}`, 400); return r.dados; };
  const linhas = async (consulta) => exigir(await pedir(`/rest/v1/${consulta}`), 'banco');
  const usuario = async (id) => exigir(await pedir(`/auth/v1/admin/users/${id}`), 'conta não encontrada');
  const mudar = async (id, corpo) => exigir(await pedir(`/auth/v1/admin/users/${id}`, { method: 'PUT', corpo }), 'não consegui mudar a conta');

  async function contas() {
    const todas = [];
    for (let pagina = 1; ; pagina++) {
      const { users } = exigir(await pedir(`/auth/v1/admin/users?per_page=1000&page=${pagina}`), 'contas');
      todas.push(...users);
      if (users.length < 1000) return todas.filter((u) => !u.is_anonymous && u.email);
    }
  }

  try {
    if (req.method !== 'POST') throw new Recusa('método errado', 405);
    const token = (req.headers.get('authorization') || '').replace(/^Bearer /i, '');
    const quem = token ? await pedir('/auth/v1/user', { token }) : { ok: false };
    if (!quem.ok || !quem.dados?.id || quem.dados.is_anonymous) throw new Recusa('entre de novo', 401);
    const eu = quem.dados.id;
    const p = await req.json().catch(() => ({})) || {};
    const senhaDigitada = () => { if (agora() / 1000 - horaDaSenha(token) > SENHA_RECENTE) throw new Recusa('digite a sua senha de novo'); };
    const anotar = (acao, alvo) => pedir('/rest/v1/registro', { method: 'POST', corpo: { quem: eu, acao, tabela: 'contas', alvo } }).then((r) => exigir(r, 'registro'));

    // Qualquer pessoa da equipe: trocar a própria senha.
    if (p.acao === 'minha-senha') {
      senhaDigitada();
      const nova = String(p.nova || '');
      if (nova.length < 8 || nova.length > 72) throw new Recusa('a senha nova precisa de 8 a 72 caracteres', 400);
      await mudar(eu, { password: nova, app_metadata: { trocar_senha: false } });
      await anotar('trocou-senha', eu);
      return responder({ ok: true });
    }

    // Daqui para baixo, só o controle.
    if ((await linhas(`perfis?select=papel&id=eq.${eu}`))[0]?.papel !== 'controle') throw new Recusa('só o controle faz isso');

    if (p.acao === 'listar') {
      const [todas, perfis, equipe] = [await contas(), await linhas('perfis?select=id,papel'), await linhas('equipe?select=usuario_id')];
      const papel = new Map(perfis.map((x) => [x.id, x.papel]));
      const naEquipe = new Set(equipe.map((x) => x.usuario_id));
      // Conta que é só de responsável não aparece aqui.
      return responder(todas.filter((u) => naEquipe.has(u.id) || papel.get(u.id) !== 'pessoa').map((u) => ({
        id: u.id, email: u.email, nome: u.app_metadata?.nome || '', controle: papel.get(u.id) === 'controle',
        entrou: Boolean(u.last_sign_in_at), provisoria: Boolean(u.app_metadata?.trocar_senha),
      })));
    }

    senhaDigitada();

    if (p.acao === 'criar') {
      const email = String(p.email || '').trim().toLowerCase();
      const nome = String(p.nome || '').trim().slice(0, 40);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Recusa('e-mail inválido', 400);
      if (!nome) throw new Recusa('falta o nome', 400);
      const existe = (await contas()).find((u) => u.email.toLowerCase() === email);
      if (existe) {
        const [perfil] = await linhas(`perfis?select=papel&id=eq.${existe.id}`);
        const naEquipe = await linhas(`equipe?select=id&usuario_id=eq.${existe.id}`);
        if (perfil?.papel === 'controle' || naEquipe.length) return responder({ id: existe.id, senha: null });
      }
      // Conta que já existia fora da equipe ganha senha nova: qualquer um pode ter criado uma com o e-mail de outra pessoa.
      const senha = senhaProvisoria();
      const corpo = { password: senha, email_confirm: true, app_metadata: { trocar_senha: true, nome } };
      const id = existe ? (await mudar(existe.id, corpo), existe.id)
        : exigir(await pedir('/auth/v1/admin/users', { method: 'POST', corpo: { email, ...corpo } }), 'não consegui criar a conta').id;
      await anotar('criou-conta', id);
      return responder({ id, senha });
    }

    if (!ID.test(p.id || '')) throw new Recusa('conta inválida', 400);
    if (p.id === eu) throw new Recusa('esta ação não vale para a sua própria conta', 400);
    const [perfil] = await linhas(`perfis?select=papel&id=eq.${p.id}`);
    const naEquipe = (await linhas(`equipe?select=id&usuario_id=eq.${p.id}`)).length > 0;
    if (perfil?.papel === 'controle') throw new Recusa('esta conta é de controle');
    await usuario(p.id);

    if (p.acao === 'nova-senha') {
      if (!naEquipe) throw new Recusa('esta conta não é da equipe', 400);
      const senha = senhaProvisoria();
      await mudar(p.id, { password: senha, app_metadata: { trocar_senha: true } });
      await anotar('nova-senha', p.id);
      return responder({ id: p.id, senha });
    }
    if (p.acao === 'apagar') {
      if (naEquipe) throw new Recusa('retire os acessos antes de apagar a conta', 400);
      if (perfil) throw new Recusa('esta conta também é de um responsável', 400);
      exigir(await pedir(`/auth/v1/admin/users/${p.id}`, { method: 'DELETE' }), 'não consegui apagar');
      await anotar('apagou-conta', p.id);
      return responder({ ok: true });
    }
    throw new Recusa('ação desconhecida', 400);
  } catch (e) {
    if (e instanceof Recusa) return responder({ message: e.message }, e.status);
    console.error(e);
    return responder({ message: 'erro na função' }, 500);
  }
}
