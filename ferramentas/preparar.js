// Comando único antes de enviar: índice, validação, varredura do código, lista offline e testes.
// Uso: node ferramentas/preparar.js [--conferir] [--sem-navegador]
// --conferir não muda arquivos (é o que o GitHub roda).
import { execSync } from 'node:child_process';
import { gerarIndice } from './indice.js';
import { gerarOffline } from './offline.js';
import { validarTudo } from './validar.js';
import { gerarSituacao } from './situacao.js';
import { revisar as revisarEspecialista } from './especialista.js';
import { atualizarRegistro } from './registro.js';
import { sincronizarCommits } from './lib/historico.js';
import { varrer } from './lib/varredura/index.js';

const conferir = process.argv.includes('--conferir');
let falhou = false;
const passo = (nome, ok, detalhe = '') => { console.log(`${ok ? '✅' : '❌'} ${nome}${detalhe ? `: ${detalhe}` : ''}`); if (!ok) falhou = true; };

passo('Índice do conteúdo', gerarIndice(conferir), conferir ? '' : 'atualizado');
const v = validarTudo();
v.erros.slice(0, 10).forEach((x) => console.log(`   ❌ ${x}`));
passo('Conteúdo', !v.erros.length, `${v.total} assunto(s), ${v.questoes} questões, ${v.avisos.length} aviso(s)`);
// Especialista: só informa (não falha). Detalhes: node ferramentas/especialista.js.
const esp = revisarEspecialista();
console.log(`🎓 Especialista: ${esp.avisos.length} aviso(s), ${esp.ranking.filter((p) => p.nota >= 50).length} para olhar primeiro (node ferramentas/especialista.js)`);
// Varredura do código: erro (importação, link, sintaxe, tamanho) falha; aviso só informa.
const varre = await varrer();
varre.achados.filter((a) => a.tipo === 'erro').slice(0, 10).forEach((a) => console.log(`   ❌ ${a.arquivo}: ${a.msg}`));
passo('Varredura do código', !varre.resumo.erros, `${varre.arquivos} arquivos, ${varre.resumo.erros} erro(s), ${varre.resumo.avisos} aviso(s) (node ferramentas/varredura.js)`);
const off = gerarOffline(conferir);
passo('Lista offline (sw.js)', off.ok, `app ${off.total} arquivos · painel ${off.painel}`);

// Situação do PLANO.md muda com a data: só é gerada fora do --conferir (o GitHub não falha por isso).
if (!conferir) {
  try { gerarSituacao(); passo('Situação do PLANO.md', true, 'atualizada'); } catch (err) { passo('Situação do PLANO.md', false, err.message); }
  try { const n = sincronizarCommits(); atualizarRegistro(); passo('Registro (próxima tarefa e HISTORICO.md)', true, `${n} commit(s) novo(s)`); } catch (err) { passo('Registro', false, err.message); }
} else {
  passo('Registro (próxima tarefa no CLAUDE.md e NOTAS.md)', atualizarRegistro({ conferir: true }), 'rode node ferramentas/registro.js se falhar');
}

const rodar = (nome, cmd) => {
  try { execSync(cmd, { stdio: 'pipe' }); passo(nome, true); } catch (err) {
    passo(nome, false);
    console.log(String(err.stdout || '').split('\n').filter((l) => /not ok|❌|Error|falhou/i.test(l)).slice(0, 15).join('\n'));
  }
};
rodar('Testes dos motores', 'node --test tests/*.test.js');
if (!process.argv.includes('--sem-navegador')) rodar('Teste no navegador', 'node tests/navegador.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste da voz', 'node tests/voz.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do painel do professor', 'node tests/painel.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste dos jogos, cartões e missão', 'node tests/jogos.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Telas no celular (nada vaza, sem **)', 'node tests/telas-celular.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do desafio, casa, editor de questões e planilhas', 'node tests/recursos.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste de usabilidade (sair da rodada, backup, foco)', 'node tests/usabilidade.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste dos recursos novos (véspera, sujeito, conjugador, álbum, colorir, pizza, loja, climas)', 'node tests/extras.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do lote das 11 ideias (jogos de pistas e seguintes)', 'node tests/ideias.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do Mercadinho da Clau (total e troco)', 'node tests/mercadinho.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste de "Ligue os pronomes"', 'node tests/ligar.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do Laboratório de medidas', 'node tests/medidas.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do Passo a passo', 'node tests/passo-a-passo.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do Desafio da Clau (chefão)', 'node tests/chefao.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do Ciclo de vida do sapo', 'node tests/ciclo.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do Meu ponto de partida (diagnóstico)', 'node tests/diagnostico.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste da Minha trilha (reforço)', 'node tests/trilha.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do bichinho (coruja ou capivara)', 'node tests/mascote.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste de Crianças e códigos (banco simulado)', 'node tests/turma.mjs');
rodar('Teste da entrada do painel (banco simulado)', 'node tests/entrar.mjs');
rodar('Teste do painel de controle (banco simulado)', 'node tests/controle.mjs');
rodar('Prova das regras do banco (Postgres local)', 'node ferramentas/banco-prova.js');
if (!process.argv.includes('--sem-navegador')) rodar('Teste do calendário (professor → aluna)', 'node tests/calendario.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste das figuras (tabela, gráfico, reta, malha, mapa, formas, tirinha, cartaz)', 'node tests/figuras.mjs');
if (!process.argv.includes('--sem-navegador')) rodar('Teste dos ícones, jogos e jornada (do Ler e Brincar)', 'node tests/jogos-novos.mjs');

console.log(falhou ? 'FALHOU' : 'TUDO OK');
process.exit(falhou ? 1 : 0);
