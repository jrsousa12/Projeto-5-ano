// Teste no navegador de "Crianças e códigos" (#turma) com o banco SIMULADO (nada sai para a internet).
// Uso: node tests/turma.mjs   (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const p = await novaPagina(nav, erros, { permissions: ['clipboard-read', 'clipboard-write'] });

const banco = { criancas: [], pedidos: [], papel: 'controle', equipe: [] };
await p.route('https://*.supabase.co/**', async (rota) => {
  const req = rota.request();
  const url = new URL(req.url());
  const corpo = req.postDataJSON?.();
  banco.pedidos.push(`${req.method()} ${url.pathname}${url.search}`);
  const json = (dados, status = 200) => rota.fulfill({ status, contentType: 'application/json', body: dados === undefined ? '' : JSON.stringify(dados) });
  if (url.pathname.endsWith('/token')) {
    if (corpo.password !== 'certa') return json({ msg: 'Invalid login credentials' }, 400);
    return json({ access_token: 't', refresh_token: 'r', expires_in: 3600, user: { id: 'u1' } });
  }
  if (url.pathname.endsWith('/logout')) return json(undefined, 204);
  if (url.pathname.endsWith('/perfis')) return json(banco.papel ? [{ papel: banco.papel }] : []);
  if (url.pathname.endsWith('/equipe')) return json(banco.equipe);
  if (url.pathname.endsWith('/turmas')) return json([{ id: 'ta', nome: 'Turma A', ano: 2027, escolas: { nome: 'Escola 1' } }]);
  if (url.pathname.endsWith('/rpc/criar_convite')) return json('ABCD2345');
  if (url.pathname.endsWith('/criancas')) {
    if (req.method() === 'POST') banco.criancas.push({ id: 'c1', ...corpo, turmas: { nome: 'Turma A' }, aparelhos: [], vinculos: [], consentimentos: [] });
    if (req.method() === 'DELETE') banco.criancas = [];
    return json(req.method() === 'GET' ? banco.criancas : undefined, req.method() === 'GET' ? 200 : 201);
  }
  return json({ message: 'não simulado' }, 404);
});
// A senha errada e a resposta 400 aparecem no console do navegador: não contam como erro do app.
const semEsperados = () => erros.splice(0, erros.length, ...erros.filter((e) => !e.includes('400')));

try {
  await p.goto(`${srv.url}/painel-professor/`);
  await p.locator('#pin').fill('2468');
  await p.locator('#pin2').fill('2468');
  await p.getByRole('button', { name: 'Criar PIN e entrar' }).click();
  await p.getByRole('link', { name: /Crianças e códigos/ }).click();

  await p.locator('#email').fill('prof@exemplo.com');
  await p.locator('#senha').fill('errada');
  await p.getByRole('button', { name: 'Entrar' }).click();
  await p.locator('.erro-campo', { hasText: 'não conferem' }).waitFor();
  conferir(true, 'senha errada mostra o aviso');
  banco.papel = null;
  await p.locator('#email').fill('prof@exemplo.com');
  await p.locator('#senha').fill('certa');
  await p.getByRole('button', { name: 'Entrar' }).click();
  await p.locator('.erro-campo', { hasText: 'não tem acesso' }).waitFor();
  conferir(true, 'conta sem acesso não entra');
  banco.papel = 'controle';
  await p.locator('#email').fill('prof@exemplo.com');
  await p.locator('#senha').fill('certa');
  await p.getByRole('button', { name: 'Entrar' }).click();
  await p.locator('#nova').waitFor();
  conferir((await p.locator('.turma-aviso').innerText()).includes('nomes inventados'), 'avisa para usar só nomes inventados');
  await foto(p, 't1-vazia');

  await p.locator('#nome').fill('  Lia Souza ');
  await p.getByRole('button', { name: 'Cadastrar' }).click();
  await p.locator('.turma-crianca').waitFor();
  conferir(banco.criancas[0].primeiro_nome === 'Lia' && banco.criancas[0].apelido === null && banco.criancas[0].turma_id === 'ta', 'só o primeiro nome vai para o banco');
  await p.getByRole('button', { name: 'Código do aparelho' }).click();
  conferir((await p.locator('.codigo').innerText()) === 'ABCD-2345', 'mostra o código');
  await p.locator('[data-copiar]').click();
  conferir((await p.evaluate(() => navigator.clipboard.readText())) === 'ABCD-2345', 'copia o código');
  await p.locator('.toast', { hasText: 'Código copiado' }).waitFor();
  await foto(p, 't2-codigo');
  conferir(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'nada vaza para o lado');

  await p.locator('summary', { hasText: 'Mais' }).click();
  await p.getByRole('button', { name: 'Apagar cadastro' }).click();
  await p.locator('.dialogo [data-r="1"]').click();
  await p.locator('h2', { hasText: '(0)' }).waitFor();
  conferir(banco.pedidos.some((x) => x.startsWith('DELETE /rest/v1/criancas?id=eq.c1')), 'apaga só o cadastro escolhido');

  await p.getByRole('button', { name: 'Sair do banco' }).click();
  await p.locator('#login').waitFor();
  conferir(await p.evaluate(() => sessionStorage.getItem('painel-nuvem')) === null, 'sair apaga a sessão');

  // Professor: gera códigos, mas não cadastra nem apaga.
  banco.papel = null; banco.equipe = [{ id: 'q1' }];
  banco.criancas = [{ id: 'c2', primeiro_nome: 'Bia', turmas: { nome: 'Turma A' }, aparelhos: [], vinculos: [], consentimentos: [] }];
  await p.locator('#email').fill('prof@exemplo.com');
  await p.locator('#senha').fill('certa');
  await p.getByRole('button', { name: 'Entrar' }).click();
  await p.locator('.turma-crianca').waitFor();
  conferir(await p.locator('#nova, [data-apagar]').count() === 0 && await p.locator('[data-codigo]').count() === 2, 'professor só vê os códigos da turma');
  semEsperados();
} catch (e) { parou(e); }
await encerrar({ erros, nav, srv, ok: 'Crianças e códigos ok' });
