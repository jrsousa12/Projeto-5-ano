// Testes do motor de varredura do código: um projeto de mentira com cada problema plantado.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { execSync } from 'node:child_process';
import { varrer } from '../ferramentas/lib/varredura/index.js';
import { analisarModulo } from '../ferramentas/lib/varredura/importacoes.js';
import { tirarImportacao } from '../ferramentas/lib/varredura/consertar.js';

function projeto(arquivos) {
  const raiz = mkdtempSync(join(tmpdir(), 'varredura-'));
  for (const [nome, texto] of Object.entries(arquivos)) {
    mkdirSync(dirname(join(raiz, nome)), { recursive: true });
    writeFileSync(join(raiz, nome), texto);
  }
  execSync('git init -q && git add -A', { cwd: raiz });
  return raiz;
}
const achar = (r, grupo, trecho = '') => r.achados.filter((a) => a.grupo === grupo && (a.arquivo + a.msg).includes(trecho));

test('analisarModulo lê imports (nomes, apelidos, padrão) e exports', () => {
  const m = analisarModulo(`import x, { a, b as c } from './m.js';\nimport * as t from './t.js';\n// import { falso } from './nao.js';\nexport const k = 1;\nexport function f() {}\nexport { g as h };\nexport default 3;`);
  assert.deepEqual(m.imports[0].nomes, ['a', 'b', 'default']);
  assert.deepEqual(m.imports[0].locais, ['a', 'c', 'x']);
  assert.equal(m.imports[1].tudo, true);
  assert.equal(m.imports.length, 2, 'import dentro de comentário não conta');
  assert.deepEqual([...m.exportados].sort(), ['default', 'f', 'h', 'k']);
});

test('tirarImportacao tira só o nome pedido e apaga a linha vazia', () => {
  const t = "import { a, b } from './x.js';\nimport { c } from './y.js';\nuse(a);\n";
  assert.equal(tirarImportacao(t, 'b').texto, "import { a } from './x.js';\nimport { c } from './y.js';\nuse(a);\n");
  assert.equal(tirarImportacao(t, 'c').texto, "import { a, b } from './x.js';\nuse(a);\n");
  assert.equal(tirarImportacao(t, 'zzz').feito, false);
});

test('varredura acha cada problema plantado e poupa o código certo', async () => {
  const raiz = projeto({
    'app-aluna/index.html': '<link href="css/a.css"><img src="img/falta.png"><script type="module" src="js/app.js"></script>',
    'app-aluna/css/a.css': '.x { background: url("../img/sumiu.png"); }',
    'app-aluna/js/app.js': "import { usa, naoExiste } from './util.js';\nimport { sobra } from './util.js';\nimport './sumiu.js';\nusa();\nconsole.log('oi');\n",
    'app-aluna/js/util.js': 'export const usa = () => interna();\nconst interna = () => 1;\nexport const sobra = 2;\nexport const ninguem = 3;\nfunction esquecida() {}\n',
    'app-aluna/js/orfao.js': 'export const solto = 1;\n',
    'app-aluna/js/quebrado.js': 'const = ;\n',
    'app-aluna/js/grande.js': 'x();\n'.repeat(301),
    'app-aluna/js/copia1.js': Array.from({ length: 7 }, (_, i) => `const linhaRepetida${i} = calcular(${i});`).join('\n'),
    'app-aluna/js/copia2.js': Array.from({ length: 7 }, (_, i) => `const linhaRepetida${i} = calcular(${i});`).join('\n'),
    'app-aluna/img/guardada.png': '',
    'app-aluna/img/usada.png': '',
    'app-aluna/js/figura.js': "export const figura = 'img/usada.png';\n",
    'CLAUDE.md': 'Rode `node ferramentas/nao-existe.js`.',
  });
  const r = await varrer({ raiz });
  assert.equal(achar(r, 'Importações', 'sumiu.js').length, 1, 'import de arquivo que não existe');
  assert.equal(achar(r, 'Importações', 'naoExiste').length, 1, 'nome que o módulo não exporta');
  assert.equal(achar(r, 'Importações sem uso', 'sobra').length, 1);
  assert.equal(achar(r, 'Exportações sem uso', 'ninguem').length, 1);
  assert.equal(achar(r, 'Exportações sem uso', 'usa').length, 0, 'export usado não acusa');
  assert.equal(achar(r, 'Funções sem uso', 'esquecida').length, 1);
  assert.equal(achar(r, 'Funções sem uso', 'interna').length, 0, 'função usada antes de criada não acusa');
  assert.equal(achar(r, 'Arquivos órfãos', 'orfao.js').length, 1);
  assert.equal(achar(r, 'Arquivos órfãos', 'util.js').length, 0);
  assert.equal(achar(r, 'Referências quebradas', 'falta.png').length, 1);
  assert.equal(achar(r, 'Referências quebradas', 'sumiu.png').length, 1);
  assert.equal(achar(r, 'Referências quebradas', '"css/a.css"').length, 0);
  assert.equal(achar(r, 'Comandos citados', 'nao-existe').length, 1);
  assert.equal(achar(r, 'Sintaxe', 'quebrado.js').length, 1);
  assert.equal(achar(r, 'Tamanho', 'grande.js').length, 1);
  assert.equal(achar(r, 'Código repetido', 'copia').length, 1);
  assert.equal(achar(r, 'Sobras de depuração', 'app.js').length, 1);
  assert.equal(achar(r, 'Imagens sem uso', 'guardada.png').length, 1);
  assert.equal(achar(r, 'Imagens sem uso', 'usada.png').length, 0, 'imagem citada no código não acusa');
  assert.equal(r.resumo.erros, 6);
  assert.equal(readFileSync(join(raiz, 'app-aluna/js/app.js'), 'utf8').includes('sobra'), true, 'sem --consertar nada muda');
});

test('o próprio projeto passa na varredura sem erros', async () => {
  const r = await varrer({ sintaxe: false });
  assert.deepEqual(r.achados.filter((a) => a.tipo === 'erro').map((a) => `${a.arquivo}: ${a.msg}`), []);
});
