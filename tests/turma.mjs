// Teste no navegador de "Crianças e códigos" (#turma) com o banco SIMULADO (nada sai para a internet).
// Uso: node tests/turma.mjs   (FOTOS=pasta salva capturas)
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';
import { novoBanco, simularBanco, entrarPainel } from './ajudantes/banco.mjs';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const p = await novaPagina(nav, erros, { permissions: ['clipboard-read', 'clipboard-write'] });

const banco = await simularBanco(p, novoBanco({
  criancas: [],
  outras(url, req, json) {
    if (url.pathname.endsWith('/turmas')) return json([{ id: 'ta', nome: 'Turma A', ano: 2027, escolas: { nome: 'Escola 1' } }]);
    if (url.pathname.endsWith('/rpc/criar_convite')) return json('ABCD2345');
    if (!url.pathname.endsWith('/criancas')) return null;
    if (req.method() === 'POST') banco.criancas.push({ id: 'c1', ...req.postDataJSON(), turmas: { nome: 'Turma A' }, aparelhos: [], vinculos: [], consentimentos: [] });
    if (req.method() === 'DELETE') banco.criancas = [];
    return json(req.method() === 'GET' ? banco.criancas : undefined, req.method() === 'GET' ? 200 : 201);
  },
}));
// A senha errada e a resposta 400 aparecem no console do navegador: não contam como erro do app.
const semEsperados = () => erros.splice(0, erros.length, ...erros.filter((e) => !e.includes('400')));

try {
  await p.goto(`${srv.url}/painel-professor/`);
  await entrarPainel(p);
  await p.getByRole('link', { name: /Crianças e códigos/ }).click();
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
  await p.locator('#cx-senha').fill('errada');
  await p.getByRole('button', { name: 'Apagar', exact: true }).click();
  await p.locator('.dialogo .aviso', { hasText: 'Senha errada' }).waitFor();
  conferir(banco.criancas.length === 1, 'senha errada não apaga o cadastro');
  await foto(p, 't3-senha');
  await p.locator('#cx-senha').fill('certa');
  await p.getByRole('button', { name: 'Apagar', exact: true }).click();
  await p.locator('h2', { hasText: '(0)' }).waitFor();
  conferir(banco.pedidos.some((x) => x.startsWith('DELETE /rest/v1/criancas?id=eq.c1')), 'apaga só o cadastro escolhido');

  await p.goto(`${srv.url}/painel-professor/#inicio`);
  await p.locator('#sair').click();

  // Professor: gera códigos, mas não cadastra nem apaga.
  banco.papel = null; banco.equipe = [{ papel: 'professor' }];
  banco.criancas = [{ id: 'c2', primeiro_nome: 'Bia', turmas: { nome: 'Turma A' }, aparelhos: [], vinculos: [], consentimentos: [] }];
  await entrarPainel(p);
  await p.getByRole('link', { name: /Crianças e códigos/ }).click();
  await p.locator('.turma-crianca').waitFor();
  conferir(await p.locator('#nova, [data-apagar]').count() === 0 && await p.locator('[data-codigo]').count() === 2, 'professor só vê os códigos da turma');
  semEsperados();
} catch (e) { parou(e); }
await encerrar({ erros, nav, srv, ok: 'Crianças e códigos ok' });
