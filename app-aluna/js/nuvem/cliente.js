// Conversa com o banco (Supabase) só com fetch: entrar, renovar, ler, gravar e chamar funções.
// A sessão fica onde quem chama mandar (o painel usa localStorage: lembra o login até sair). A senha nunca é guardada.
import { NUVEM } from './config.js';

const FOLGA = 60000; // renova 1 minuto antes de vencer

export class ErroNuvem extends Error {
  constructor(tipo, mensagem, codigo) { super(mensagem); this.tipo = tipo; this.codigo = codigo; } // 'rede' | 'entrada' | 'sessao' | 'banco'
}

export function criarCliente({ guarda, chaveSessao, buscar = (...a) => fetch(...a), agora = () => Date.now() }) {
  const ler = () => { try { return JSON.parse(guarda.getItem(chaveSessao) || 'null'); } catch { return null; } };
  const apagar = () => guarda.removeItem(chaveSessao);

  async function chamar(caminho, { method = 'GET', corpo, token, cabecalhos = {} } = {}) {
    let r;
    try {
      r = await buscar(NUVEM.url + caminho, {
        method,
        headers: {
          apikey: NUVEM.chave, 'Content-Type': 'application/json', ...cabecalhos,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: corpo === undefined ? undefined : JSON.stringify(corpo),
      });
    } catch { throw new ErroNuvem('rede', 'sem resposta do banco'); }
    const texto = await r.text();
    let dados = null;
    try { dados = texto ? JSON.parse(texto) : null; } catch { /* resposta que não é JSON */ }
    if (!r.ok) {
      const tipo = r.status === 401 ? 'sessao' : r.status >= 500 || r.status === 429 ? 'rede' : 'banco';
      throw new ErroNuvem(tipo, dados?.msg || dados?.message || dados?.error_description || `erro ${r.status}`, dados?.code);
    }
    return dados;
  }

  function guardar(s) {
    const sessao = { token: s.access_token, renovar: s.refresh_token, vence: agora() + s.expires_in * 1000, usuario: s.user.id, email: s.user.email, provisoria: Boolean(s.user.app_metadata?.trocar_senha) };
    guarda.setItem(chaveSessao, JSON.stringify(sessao));
    return sessao;
  }

  // Vários pedidos ao mesmo tempo: uma renovação só (o código de renovar vale uma vez).
  let renovando = null;
  async function sessao() {
    const s = ler();
    if (!s || s.vence - FOLGA > agora()) return s;
    renovando ||= renovar(s).finally(() => { renovando = null; });
    return renovando;
  }

  async function renovar(s) {
    try {
      return guardar(await chamar('/auth/v1/token?grant_type=refresh_token', { method: 'POST', corpo: { refresh_token: s.renovar } }));
    } catch (e) {
      if (e.tipo === 'rede') throw e;
      apagar();
      return null;
    }
  }

  async function comSessao(caminho, opcoes = {}) {
    const s = await sessao();
    if (!s) throw new ErroNuvem('sessao', 'entre de novo');
    try { return await chamar(caminho, { ...opcoes, token: s.token }); } catch (e) { if (e.tipo === 'sessao') apagar(); throw e; }
  }

  const GRAVAR = { Prefer: 'return=minimal' };
  return {
    entrou: () => Boolean(ler()),
    usuario: () => ler()?.usuario || null,
    email: () => ler()?.email || '',
    senhaProvisoria: () => Boolean(ler()?.provisoria),
    // Pede a senha de novo antes de uma ação séria.
    async confirmarSenha(senha) { await this.entrar(ler()?.email || '', senha); },
    async entrar(email, senha) {
      try {
        return guardar(await chamar('/auth/v1/token?grant_type=password', { method: 'POST', corpo: { email, password: senha } }));
      } catch (e) {
        if (e.tipo === 'rede') throw e;
        throw new ErroNuvem('entrada', e.message);
      }
    },
    async sair() {
      const s = ler();
      apagar();
      if (s) await chamar('/auth/v1/logout?scope=local', { method: 'POST', token: s.token }).catch(() => {});
    },
    ler: (consulta) => comSessao(`/rest/v1/${consulta}`),
    inserir: (tabela, linha) => comSessao(`/rest/v1/${tabela}`, { method: 'POST', corpo: linha, cabecalhos: GRAVAR }),
    mudar: (consulta, campos) => comSessao(`/rest/v1/${consulta}`, { method: 'PATCH', corpo: campos, cabecalhos: GRAVAR }),
    apagar: (consulta) => comSessao(`/rest/v1/${consulta}`, { method: 'DELETE', cabecalhos: GRAVAR }),
    servidor: (nome, dados) => comSessao(`/functions/v1/${nome}`, { method: 'POST', corpo: dados }),
    funcao: (nome, dados) => comSessao(`/rest/v1/rpc/${nome}`, { method: 'POST', corpo: dados }),
  };
}
