// Cliente do banco (app-aluna/js/nuvem/cliente.js) com um fetch de mentira.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { criarCliente } from '../app-aluna/js/nuvem/cliente.js';

const memoria = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: (k) => m.delete(k) }; };
const resposta = (status, corpo) => ({ ok: status < 300, status, text: async () => (corpo === undefined ? '' : JSON.stringify(corpo)) });
const login = { access_token: 'a1', refresh_token: 'r1', expires_in: 3600, user: { id: 'u1' } };

function montar(respostas) {
  const pedidos = [];
  let hora = 0;
  const guarda = memoria();
  const cliente = criarCliente({
    guarda, chaveSessao: 's', agora: () => hora,
    buscar: async (url, op) => { pedidos.push({ url, op }); const r = respostas.shift(); if (r instanceof Error) throw r; return r; },
  });
  return { cliente, pedidos, guarda, passar: (ms) => { hora += ms; } };
}

test('entra, guarda a sessão sem a senha e manda o token', async () => {
  const { cliente, pedidos, guarda } = montar([resposta(200, login), resposta(200, [1])]);
  await cliente.entrar('a@b.c', 'segredo');
  assert.equal(cliente.usuario(), 'u1');
  assert.ok(!guarda.getItem('s').includes('segredo'));
  assert.deepEqual(await cliente.ler('criancas'), [1]);
  assert.equal(pedidos[1].op.headers.Authorization, 'Bearer a1');
});

test('renova o token quando está para vencer', async () => {
  const { cliente, pedidos, passar } = montar([resposta(200, login), resposta(200, { ...login, access_token: 'a2' }), resposta(201)]);
  await cliente.entrar('a@b.c', 'x');
  passar(3600000);
  await cliente.inserir('criancas', { primeiro_nome: 'Lia' });
  assert.match(pedidos[1].url, /grant_type=refresh_token/);
  assert.equal(pedidos[2].op.headers.Authorization, 'Bearer a2');
});

test('separa senha errada, falta de internet e sessão vencida', async () => {
  const a = montar([resposta(400, { msg: 'Invalid login credentials' })]);
  await assert.rejects(a.cliente.entrar('a@b.c', 'x'), { tipo: 'entrada' });
  const b = montar([new TypeError('offline')]);
  await assert.rejects(b.cliente.entrar('a@b.c', 'x'), { tipo: 'rede' });
  const c = montar([resposta(200, login), resposta(401, { message: 'JWT expired' })]);
  await c.cliente.entrar('a@b.c', 'x');
  await assert.rejects(c.cliente.ler('criancas'), { tipo: 'sessao' });
  assert.equal(c.cliente.entrou(), false);
});

test('pedidos ao mesmo tempo renovam uma vez só', async () => {
  const { cliente, pedidos, passar } = montar([resposta(200, login), resposta(200, { ...login, access_token: 'a2' }), resposta(200, []), resposta(200, [])]);
  await cliente.entrar('a@b.c', 'x');
  passar(3600000);
  await Promise.all([cliente.ler('perfis'), cliente.ler('equipe')]);
  assert.equal(pedidos.filter((p) => p.url.includes('refresh_token')).length, 1);
});
