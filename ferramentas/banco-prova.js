// Prova das regras do banco SEM internet: monta um Postgres temporário com banco/*.sql, roda banco/testes/isolamento.sql
// e depois abre furos de propósito (a prova tem de acusar cada um). Uso: node ferramentas/banco-prova.js
import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BANCO = join(import.meta.dirname, '..', 'banco');
const versoes = existsSync('/usr/lib/postgresql') ? readdirSync('/usr/lib/postgresql').sort((a, b) => b - a) : [];
const bin = versoes.map((v) => `/usr/lib/postgresql/${v}/bin`).find((b) => existsSync(join(b, 'initdb')));
if (!bin) { console.log('Banco: sem Postgres nesta máquina, prova local pulada'); process.exit(0); }

// O que o Supabase já traz pronto: papéis, auth.users, auth.uid(), auth.jwt() e pgcrypto.
const SUPABASE = `create role anon nologin; create role authenticated nologin;
create schema auth; create schema extensions; create extension pgcrypto schema extensions;
create table auth.users (id uuid primary key);
create function auth.jwt() returns jsonb language sql stable as $$ select nullif(current_setting('request.jwt.claims', true), '')::jsonb $$;
create function auth.uid() returns uuid language sql stable as $$ select (auth.jwt() ->> 'sub')::uuid $$;
grant usage on schema auth, public to anon, authenticated;
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on functions to anon, authenticated;`;

const FUROS = {
  'rede lê as crianças': 'create policy furo on public.criancas for select to authenticated using (private.coordena_rede((select e.rede_id from public.escolas e join public.turmas t on t.escola_id = e.id where t.id = turma_id)))',
  'controle lê relatórios': 'create policy furo on public.relatorios for select to authenticated using (private.sou_controle())',
  'coordenação lê observação privada': 'create policy furo on public.observacoes for select to authenticated using (private.ensino(crianca_id))',
  'qualquer um entra na equipe': 'create policy furo on public.equipe for insert to authenticated with check (true)',
  'grava sem consentimento': 'create policy furo on public.relatorios for insert to authenticated with check (private.sou_aparelho(crianca_id))',
  'tabela sem regra (RLS desligada)': 'alter table public.observacoes disable row level security',
};

const pasta = mkdtempSync(join(tmpdir(), 'banco-'));
chmodSync(pasta, 0o777);
const raiz = process.getuid() === 0; // o Postgres não roda como root
const rodar = (cmd, args, entrada) => execFileSync(raiz ? 'runuser' : cmd, raiz ? ['-u', 'postgres', '--', cmd, ...args] : args,
  { input: entrada, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], cwd: pasta });
const dados = join(pasta, 'dados');
const sql = (texto) => {
  try { return rodar(join(bin, 'psql'), ['-h', pasta, '-U', 'postgres', '-d', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAt'], texto); } catch (e) { return String(e.stderr); }
};
let falhas = 0;
const dizer = (ok, texto) => { console.log(`${ok ? '✅' : '❌'} ${texto}`); if (!ok) falhas++; };
try {
  rodar(join(bin, 'initdb'), ['-D', dados, '-U', 'postgres', '-A', 'trust', '-E', 'UTF8', '--locale=C.UTF-8']);
  rodar(join(bin, 'pg_ctl'), ['-D', dados, '-w', '-l', join(pasta, 'log'), '-o', `-k ${pasta} -c listen_addresses=''`, 'start']);
  const arquivos = readdirSync(BANCO).filter((f) => f.endsWith('.sql')).sort();
  for (const [nome, texto] of [['base', SUPABASE], ...arquivos.map((f) => [f, readFileSync(join(BANCO, f), 'utf8')])]) {
    const r = sql(`begin;\n${texto}\ncommit;`);
    if (/ERROR/.test(r)) throw new Error(`${nome}: ${r}`);
  }
  const prova = readFileSync(join(BANCO, 'testes', 'isolamento.sql'), 'utf8');
  const certo = sql(prova);
  dizer(/RESULTADO: \d+ verificações OK/.test(certo), `banco do zero: ${certo.match(/(RESULTADO|FALHOU)[^\n]*/)?.[0]}`);
  for (const [nome, furo] of Object.entries(FUROS)) {
    const r = sql(`begin;\n${furo};\n${prova}`);
    dizer(/FALHOU/.test(r), `furo "${nome}" → ${r.match(/(FALHOU|RESULTADO)[^\n]*/)?.[0]}`);
  }
} catch (e) { dizer(false, e.stderr ? String(e.stderr) : e.message); } finally {
  try { rodar(join(bin, 'pg_ctl'), ['-D', dados, '-m', 'immediate', 'stop']); } catch { /* não chegou a ligar */ }
  rmSync(pasta, { recursive: true, force: true });
}
process.exit(falhas ? 1 : 0);
