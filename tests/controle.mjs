// Painel de controle com o banco SIMULADO: redes/escolas/turmas, contas e acessos, registro, senha provisória. Uso: node tests/controle.mjs
import { iniciarServidor } from './ajudantes/servidor.mjs';
import { chromium, conferir, foto, novaPagina, parou, encerrar } from './ajudantes/teste.mjs';
import { novoBanco, simularBanco, entrarPainel, SENHA } from './ajudantes/banco.mjs';

const srv = await iniciarServidor();
const nav = await chromium.launch();
const erros = [];
const p = await novaPagina(nav, erros, { permissions: ['clipboard-read', 'clipboard-write'] });
let n = 0;
const t = { redes: [], escolas: [], turmas: [], equipe: [], criancas: [] };
let contas = [{ id: 'u1', email: 'dono@exemplo.com', nome: '', controle: true, entrou: true }];
const banco = await simularBanco(p, novoBanco({
  outras(url, req, json) {
    const nome = url.pathname.split('/').pop();
    const corpo = req.postDataJSON?.();
    if (url.pathname.includes('/functions/')) {
      if (corpo.acao === 'listar') return json(contas);
      if (corpo.acao === 'criar') {
        if (corpo.email === 'ruim@exemplo.com') return json({ message: 'e-mail inválido' }, 400);
        contas.push({ id: 'u2', email: corpo.email, nome: corpo.nome, provisoria: true });
        return json({ id: 'u2', senha: 'abcd-efgh-2345' });
      }
      if (corpo.acao === 'nova-senha') return json({ id: corpo.id, senha: 'nova-nova-2345' });
      if (corpo.acao === 'apagar') { contas = contas.filter((c) => c.id !== corpo.id); return json({ ok: true }); }
      if (corpo.acao === 'minha-senha') { banco.senha = corpo.nova; banco.provisoria = false; return json({ ok: true }); }
    }
    if (nome === 'registro') return json([{ quando: '2027-01-02T12:00:00Z', quem: 'u1', acao: 'insert', tabela: 'turmas', alvo: t.turmas[0]?.id }, { quando: '2027-01-02T11:00:00Z', quem: null, acao: 'delete', tabela: 'redes', alvo: 'x' }]);
    if (!t[nome] || (nome === 'equipe' && url.search.includes('usuario_id=eq'))) return null;
    const id = url.searchParams.get('id')?.slice(3);
    if (req.method() === 'POST') { t[nome].push({ id: `${nome}${++n}`, ...corpo }); return json(undefined, 201); }
    if (req.method() === 'PATCH') { Object.assign(t[nome].find((x) => x.id === id), corpo); return json(undefined, 204); }
    if (req.method() === 'DELETE') {
      if (nome === 'redes' && t.escolas.some((e) => e.rede_id === id)) return json({ code: '23503', message: 'violates foreign key' }, 409);
      t[nome] = t[nome].filter((x) => x.id !== id); return json(undefined, 204);
    }
    return json(nome === 'turmas' ? t.turmas.map((x) => ({ ...x, criancas: [] })) : t[nome]);
  },
}));
const clicar = (nome) => p.getByRole('button', { name: nome, exact: true }).click();
const enviar = async (campos, botao) => { for (const [id, v] of Object.entries(campos)) await p.locator(`#cx-${id}`).fill(v); await p.locator('.dialogo').getByRole('button', { name: botao }).click(); };
const fechou = () => p.locator('.dialogo').waitFor({ state: 'detached' });
const semVazar = async (onde) => conferir(await p.evaluate(() => document.documentElement.scrollWidth <= 390), `nada vaza para o lado (${onde})`);

try {
  await p.goto(`${srv.url}/painel-professor/`);
  await entrarPainel(p);
  await p.getByRole('link', { name: /Painel de controle/ }).click();
  await clicar('Nova rede');
  await enviar({ nome: 'Rede de teste' }, 'Criar');
  await clicar('Nova escola em Rede de teste');
  await enviar({ nome: 'Escola de teste com nome bem comprido' }, 'Criar');
  await clicar('Nova turma em Escola de teste com nome bem comprido');
  await enviar({ nome: '5º A', ano: '2027' }, 'Criar');
  await p.locator('.lugar-turmas', { hasText: '5º A · 2027' }).waitFor();
  conferir(t.escolas[0].rede_id === t.redes[0].id && t.turmas[0].escola_id === t.escolas[0].id, 'cria rede, escola e turma ligadas');
  await foto(p, 'c1-controle'); await semVazar('controle');
  await clicar('Mudar 5º A');
  await enviar({ nome: '5º B' }, 'Salvar');
  await p.locator('.lugar-turmas', { hasText: '5º B' }).waitFor();
  conferir(t.turmas[0].nome === '5º B', 'muda o nome');
  await clicar('Apagar Rede de teste');
  await enviar({ senha: 'errada' }, 'Apagar');
  await p.locator('.dialogo .aviso', { hasText: 'Senha errada' }).waitFor();
  await enviar({ senha: SENHA }, 'Apagar');
  await p.locator('.dialogo .aviso', { hasText: 'Apague primeiro' }).waitFor();
  conferir(t.redes.length === 1, 'rede com escola dentro não é apagada');
  await p.locator('.dialogo').getByRole('button', { name: 'Cancelar' }).click();

  await p.getByRole('link', { name: /Equipe e acessos/ }).click();
  await p.locator('#nova-pessoa').click();
  await foto(p, 'c2-nova-pessoa');
  await enviar({ nome: 'Rosa', email: 'ruim@exemplo.com', senha: SENHA }, 'Criar conta');
  await p.locator('.dialogo .aviso', { hasText: 'e-mail inválido' }).waitFor();
  conferir(await p.locator('#cx-nome').inputValue() === 'Rosa' && await p.locator('#cx-senha').inputValue() === '', 'erro mantém o que foi digitado, menos a senha');
  await enviar({ email: 'rosa@exemplo.com', senha: SENHA }, 'Criar conta');
  await p.locator('.senha-pronta').waitFor();
  conferir(t.equipe[0].usuario_id === 'u2' && t.equipe[0].papel === 'professor' && t.equipe[0].turma_id === t.turmas[0].id, 'conta nova ligada à turma');
  await clicar('📋 Copiar a mensagem');
  const msg = await p.evaluate(() => navigator.clipboard.readText());
  conferir(msg.includes('abcd-efgh-2345') && msg.includes('/painel-professor/') && msg.includes('rosa@exemplo.com'), 'mensagem pronta com endereço, e-mail e senha provisória');
  await foto(p, 'c3-equipe'); await semVazar('equipe');
  await p.locator('[data-conta="u2"] [data-senha]').click();
  await enviar({ senha: SENHA }, 'Criar senha');
  await p.locator('.senha-pronta', { hasText: 'nova-nova-2345' }).waitFor();
  conferir(true, 'gera nova senha');
  await p.locator('[data-conta="u2"] [data-retirar]').click();
  await enviar({ senha: SENHA }, 'Retirar'); await fechou();
  await p.locator('[data-conta="u2"] [data-apagar]').click();
  conferir(t.equipe.length === 0, 'retira o acesso');
  await enviar({ senha: SENHA }, 'Apagar'); await fechou();
  await p.locator('h2', { hasText: 'Pessoas (1)' }).waitFor();
  conferir(await p.locator('[data-conta="u1"] [data-apagar], [data-conta="u1"] [data-senha]').count() === 0, 'a conta de controle não pode ser apagada');

  await p.goto(`${srv.url}/painel-professor/#registro`);
  await p.locator('.registro li').first().waitFor();
  const reg = await p.locator('.registro').innerText();
  conferir(reg.includes('dono@exemplo.com criou a turma 5º B') && reg.includes('sistema apagou a rede'), 'registro em português');
  await foto(p, 'c4-registro'); await semVazar('registro');

  // Professora com senha provisória: troca antes de tudo e não vê o controle.
  await p.goto(`${srv.url}/painel-professor/#inicio`);
  await p.locator('#sair').click();
  Object.assign(banco, { papel: null, equipe: [{ papel: 'professor' }], usuario: 'u2', provisoria: true });
  await entrarPainel(p);
  await p.locator('#troca').waitFor();
  await p.goto(`${srv.url}/painel-professor/#exercicios`);
  conferir(await p.locator('#troca').count() === 1, 'senha provisória não deixa pular a troca');
  await p.locator('#atual').fill(SENHA);
  await p.locator('#nova').fill('minha-senha-9');
  await p.locator('#nova2').fill('diferente-99');
  await clicar('Salvar a senha');
  await p.locator('.aviso', { hasText: 'estão diferentes' }).waitFor();
  await p.locator('#nova2').fill('minha-senha-9');
  await foto(p, 'c5-senha');
  await clicar('Salvar a senha');
  await p.locator('#troca').waitFor({ state: 'detached' });
  conferir(banco.senha === 'minha-senha-9', 'troca a senha e segue para o painel');
  await p.goto(`${srv.url}/painel-professor/#controle`);
  await p.locator('#sair').waitFor();
  conferir(await p.locator('#lugares').count() === 0 && await p.getByRole('link', { name: /Painel de controle/ }).count() === 0, 'professora não vê o painel de controle');
} catch (e) { parou(e); }
// Respostas 400 e 409 simuladas aparecem no console do navegador: esperadas.
erros.splice(0, erros.length, ...erros.filter((e) => !/400|409/.test(e)));
await encerrar({ erros, nav, srv, ok: 'Painel de controle ok' });
