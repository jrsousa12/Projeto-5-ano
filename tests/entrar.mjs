// Entrada do painel (e-mail e senha) com o banco SIMULADO: senha errada, conta sem acesso, dados do tempo do PIN,
// abrir sem banco, acesso retirado e uma conta não vê os dados da outra. Uso: node tests/entrar.mjs
import { createHash } from 'node:crypto';
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';
import { novoBanco, simularBanco, entrarPainel } from './ajudantes/banco.mjs';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const p = await novaPagina(nav, erros);
const banco = await simularBanco(p, novoBanco());
const URL_PAINEL = `${srv.url}/painel-professor/`;
const PIN = '2468'; // inventado
const ANTIGO = { pin: { sal: 'abc', hash: createHash('sha256').update(`abc${PIN}`).digest('hex') }, alunas: {}, tarefas: [{ id: 't1', titulo: 'Tarefa antiga' }] };
const doAparelho = (chave) => p.evaluate((k) => localStorage.getItem(k), chave);
const abrir = async () => { await p.goto('about:blank'); await p.goto(URL_PAINEL); };
const envelhecer = () => p.evaluate(() => { const a = JSON.parse(localStorage.getItem('painel-acesso')); a.visto -= 3600000; localStorage.setItem('painel-acesso', JSON.stringify(a)); });

try {
  await p.goto(URL_PAINEL);
  await p.evaluate((d) => localStorage.setItem('clau-painel', JSON.stringify(d)), ANTIGO);
  await abrir();
  await p.locator('#email').waitFor();
  await foto(p, 'e1-entrar');
  await entrarPainel(p, 'errada');
  await p.locator('.aviso', { hasText: 'não conferem' }).waitFor();
  conferir(true, 'senha errada mostra o aviso');
  banco.papel = null;
  await entrarPainel(p);
  await p.locator('.aviso', { hasText: 'não tem acesso' }).waitFor();
  conferir(await doAparelho('painel-nuvem') === null, 'conta sem acesso não entra nem fica guardada');

  banco.equipe = [{ papel: 'escola' }];
  await entrarPainel(p);
  await p.locator('.aviso', { hasText: 'em construção' }).waitFor();
  conferir(await doAparelho('painel-nuvem') === null, 'coordenação recebe o aviso de painel em construção');

  // Professor de uma turma: entra e traz os dados do tempo do PIN.
  banco.equipe = [{ papel: 'professor' }];
  await entrarPainel(p);
  await p.locator('#pin').fill('1111');
  await foto(p, 'e2-antigo');
  await p.getByRole('button', { name: 'Trazer para a minha conta' }).click();
  await p.locator('.aviso', { hasText: 'PIN errado' }).waitFor();
  conferir(await doAparelho('clau-painel:u1') === null, 'PIN errado não traz os dados');
  await p.locator('#pin').fill(PIN);
  await p.getByRole('button', { name: 'Trazer para a minha conta' }).click();
  await p.locator('#sair').waitFor();
  const novo = JSON.parse(await doAparelho('clau-painel:u1'));
  conferir(novo.tarefas[0].id === 't1' && !('pin' in novo) && await doAparelho('clau-painel') === null, 'PIN certo traz os dados e o PIN some do aparelho');
  conferir(!(await p.evaluate(() => JSON.stringify(localStorage))).includes('certa'), 'a senha não fica no aparelho');
  await foto(p, 'e3-inicio');

  // Lembra o login e abre com o banco fora do ar.
  await envelhecer();
  banco.foraDoAr = true;
  await abrir();
  await p.locator('#sair').waitFor();
  await p.waitForTimeout(300);
  conferir(await p.locator('#sair').count() === 1, 'lembra o login e abre sem o banco');
  banco.foraDoAr = false;

  // Retiraram o acesso: sai na próxima conferência.
  banco.equipe = [];
  await abrir();
  await p.locator('.aviso', { hasText: 'não tem acesso' }).waitFor();
  conferir(await doAparelho('painel-acesso') === null, 'acesso retirado sai do painel');

  // Outra conta no mesmo aparelho começa vazia.
  banco.usuario = 'u2'; banco.papel = 'controle';
  await entrarPainel(p);
  await p.locator('#sair').waitFor();
  conferir(await doAparelho('clau-painel:u2') === null && (await doAparelho('clau-painel:u1')).includes('t1') && !(await p.locator('#tela').innerText()).includes('Tarefa antiga'), 'uma conta não vê os dados da outra');
  await p.locator('#sair').click();
  await p.locator('#email').waitFor();
  conferir(await doAparelho('painel-nuvem') === null, 'sair apaga a sessão');
  conferir(banco.pedidos.some((x) => x.includes('/logout?scope=local')), 'sair vale só para este aparelho');
  conferir(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'nada vaza para o lado');
} catch (e) { parou(e); }
// Senha errada (400) e banco fora do ar aparecem no console do navegador: esperados.
erros.splice(0, erros.length, ...erros.filter((e) => !/400|ERR_FAILED/.test(e)));
await encerrar({ erros, nav, srv, ok: 'Entrada do painel ok' });
