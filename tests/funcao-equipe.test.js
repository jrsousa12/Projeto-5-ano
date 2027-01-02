// Função do servidor "equipe" (banco/funcoes/equipe/logica.js) com um Supabase de mentira.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tratar, senhaProvisoria } from '../banco/funcoes/equipe/logica.js';

const AGORA = 1800000000;
const id = (n) => `${String(n).repeat(8)}-0000-4000-8000-000000000000`;
const [DONO, PROF, PAI, SOLTA] = [1, 2, 3, 4].map(id);
const tokenDe = (quem, idade = 60) => `x.${btoa(JSON.stringify({ sub: quem, amr: [{ method: 'password', timestamp: AGORA - idade }] }))}.y`;

function montar() {
  const m = {
    contas: [DONO, PROF, PAI, SOLTA].map((i, n) => ({ id: i, email: `p${n}@exemplo.com`, app_metadata: {} })).concat({ id: id(5), email: '', is_anonymous: true }),
    perfis: [{ id: DONO, papel: 'controle' }, { id: PAI, papel: 'pessoa' }], equipe: [{ id: 'q', usuario_id: PROF }], registro: [], mudancas: [],
  };
  const buscar = async (url, { method, headers, body }) => {
    const u = new URL(url); const c = body && JSON.parse(body); const ok = (d, status = 200) => new Response(JSON.stringify(d), { status });
    const alvo = u.pathname.split('/admin/users/')[1];
    if (u.pathname === '/auth/v1/user') {
      const t = headers.Authorization.slice(7);
      return t.startsWith('x.') ? ok(m.contas.find((x) => x.id === JSON.parse(atob(t.split('.')[1])).sub)) : ok({ msg: 'ruim' }, 401);
    }
    if (headers.Authorization !== 'Bearer SECRETA') return ok({ msg: 'sem chave' }, 403);
    if (alvo && method === 'PUT') { m.mudancas.push({ id: alvo, ...c }); return ok({ id: alvo }); }
    if (alvo && method === 'DELETE') { m.contas = m.contas.filter((x) => x.id !== alvo); return ok({}); }
    if (alvo) { const a = m.contas.find((x) => x.id === alvo); return a ? ok(a) : ok({ msg: 'nada' }, 404); }
    if (u.pathname.endsWith('/admin/users')) {
      if (method === 'POST') { m.contas.push({ id: id(6), ...c }); return ok({ id: id(6) }); }
      return ok({ users: m.contas });
    }
    const tabela = u.pathname.split('/').pop();
    if (method === 'POST') { m[tabela].push(c); return new Response(null, { status: 201 }); }
    const filtro = u.searchParams.get('id') || u.searchParams.get('usuario_id');
    const campo = u.searchParams.has('usuario_id') ? 'usuario_id' : 'id';
    return ok(m[tabela].filter((x) => !filtro || x[campo] === filtro.slice(3)));
  };
  m.chamar = async (token, corpo) => {
    const r = await tratar(new Request('https://f/equipe', { method: 'POST', headers: token ? { authorization: `Bearer ${token}` } : {}, body: JSON.stringify(corpo) }),
      { url: 'https://s', secreta: 'SECRETA', buscar, agora: () => AGORA * 1000 });
    return { status: r.status, dados: await r.json() };
  };
  return m;
}

test('só o controle mexe nas contas', async () => {
  for (const acao of ['listar', 'criar', 'nova-senha', 'apagar']) {
    const m = montar();
    for (const t of [null, 'falso']) assert.equal((await m.chamar(t, { acao })).status, 401);
    for (const q of [PROF, PAI, SOLTA]) assert.equal((await m.chamar(tokenDe(q), { acao, id: SOLTA, email: 'a@b.co', nome: 'X' })).status, 403);
    assert.equal(m.mudancas.length + m.registro.length, 0);
    assert.equal(m.contas.length, 5);
  }
});

test('ação séria pede senha digitada há pouco', async () => {
  const m = montar();
  for (const acao of ['criar', 'nova-senha', 'apagar', 'minha-senha']) assert.equal((await m.chamar(tokenDe(DONO, 3600), { acao, id: PROF, nova: 'outra-senha' })).status, 403);
  assert.equal((await m.chamar(tokenDe(DONO, 3600), { acao: 'listar' })).status, 200);
});

test('lista a equipe sem responsáveis nem aparelhos de crianças', async () => {
  const { dados } = await montar().chamar(tokenDe(DONO), { acao: 'listar' });
  assert.deepEqual(dados.map((x) => x.id), [DONO, PROF, SOLTA]);
});

test('cria conta com senha provisória e registra', async () => {
  const m = montar();
  const { dados } = await m.chamar(tokenDe(DONO), { acao: 'criar', email: ' Nova@Exemplo.com ', nome: 'Rosa' });
  const nova = m.contas.at(-1);
  assert.equal(nova.email, 'nova@exemplo.com');
  assert.equal(nova.password, dados.senha);
  assert.equal(nova.app_metadata.trocar_senha, true);
  assert.deepEqual(m.registro, [{ quem: DONO, acao: 'criou-conta', tabela: 'contas', alvo: dados.id }]);
  assert.equal((await m.chamar(tokenDe(DONO), { acao: 'criar', email: 'semarroba', nome: 'X' })).status, 400);
});

test('conta que já existe: da equipe não muda; de fora ganha senha nova', async () => {
  const m = montar();
  assert.deepEqual((await m.chamar(tokenDe(DONO), { acao: 'criar', email: 'p1@exemplo.com', nome: 'X' })).dados, { id: PROF, senha: null });
  assert.equal(m.mudancas.length, 0);
  const r = await m.chamar(tokenDe(DONO), { acao: 'criar', email: 'p3@exemplo.com', nome: 'X' });
  assert.equal(m.mudancas[0].id, SOLTA);
  assert.equal(m.mudancas[0].password, r.dados.senha);
});

test('nova senha e apagar só onde pode', async () => {
  const m = montar();
  const pedir = async (acao, alvo) => (await m.chamar(tokenDe(DONO), { acao, id: alvo })).status;
  assert.equal(await pedir('nova-senha', PROF), 200);
  assert.equal(await pedir('nova-senha', PAI), 400);
  assert.equal(await pedir('nova-senha', DONO), 400);
  assert.equal(await pedir('apagar', PROF), 400);
  assert.equal(await pedir('apagar', PAI), 400);
  assert.equal(await pedir('apagar', '../x'), 400);
  assert.equal(await pedir('apagar', SOLTA), 200);
  assert.ok(!m.contas.some((x) => x.id === SOLTA));
});

test('cada um troca só a própria senha', async () => {
  const m = montar();
  assert.equal((await m.chamar(tokenDe(PROF), { acao: 'minha-senha', nova: 'curta' })).status, 400);
  assert.equal((await m.chamar(tokenDe(PROF), { acao: 'minha-senha', nova: 'bem-comprida', id: DONO })).status, 200);
  assert.deepEqual(m.mudancas, [{ id: PROF, password: 'bem-comprida', app_metadata: { trocar_senha: false } }]);
});

test('senha provisória tem o formato certo e não repete', () => {
  const s = new Set(Array.from({ length: 200 }, senhaProvisoria));
  assert.equal(s.size, 200);
  for (const x of s) assert.match(x, /^[a-hjkmnp-z2-9]{4}(-[a-hjkmnp-z2-9]{4}){2}$/);
});
