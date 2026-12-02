// Gancho UserPromptSubmit: quando o dono cola na conversa a resposta do Gemini (JSON com
// "questoes"), salva o texto em roteiros/respostas/ e roda o diagnóstico do ciclo (--analisar).
// O Claude recebe só o caminho e o diagnóstico: não precisa reescrever o JSON à mão.
// Nunca bloqueia a mensagem: qualquer falha termina em silêncio.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

try {
  const entrada = JSON.parse(readFileSync(0, 'utf8') || '{}');
  const texto = String(entrada.prompt || '');
  const pareceGemini = texto.includes('"questoes"') && /"(alternativas|afirmacao|pares|itens)"/.test(texto);
  if (!pareceGemini) process.exit(0);

  const raiz = process.env.CLAUDE_PROJECT_DIR || entrada.cwd || process.cwd();
  const pasta = join(raiz, 'roteiros', 'respostas');
  mkdirSync(pasta, { recursive: true });
  const agora = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
  const rel = `roteiros/respostas/gemini-${agora}.txt`;
  writeFileSync(join(raiz, rel), texto);

  const r = spawnSync('node', ['ferramentas/ciclo.js', rel, '--analisar'], { cwd: raiz, encoding: 'utf8', timeout: 25000 });
  const diagnostico = `${r.stdout || ''}${r.stderr || ''}`.trim() || '(o diagnóstico não rodou)';
  const qtd = diagnostico.match(/📥 (\d+) assunto/)?.[1] || '?';
  const contexto = [
    `[captura-gemini] A mensagem do dono é uma resposta do Gemini. O texto inteiro já foi salvo em ${rel}.`,
    'NÃO reescreva o JSON à mão. Diagnóstico automático (nada foi gravado ainda):',
    diagnostico,
    `Para gravar: node ferramentas/ciclo.js ${rel}  (acrescente --substituir só se o dono pedir para trocar um assunto que já existe).`,
    'Pendências marcadas com 👀 ou ❌ precisam de conserto à mão (edite o arquivo salvo e rode de novo).',
  ].join('\n');
  process.stdout.write(JSON.stringify({
    systemMessage: `🦉 Resposta do Gemini salva em ${rel} (${qtd} assunto(s)); diagnóstico pronto.`,
    hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: contexto },
  }));
} catch {
  process.exit(0);
}
