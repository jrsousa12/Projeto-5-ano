-- Bora Estudar! · A1: redes, escolas, turmas e papéis (PLANO-BANCO.md §10).
-- Substitui as regras do 02: o "professor que vê tudo" deixa de existir.
do $$ declare p record; begin
  for p in select tablename, policyname from pg_policies where schemaname = 'public' loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;
drop function private.eh_professor();
drop function private.sou_familia();

-- ---------- Tabelas ----------
-- 'controle' = dono do projeto. O resto é 'pessoa': o que ela vê vem de equipe (trabalho) e de vinculos (filhos).
alter table public.perfis drop constraint perfis_papel_check;
update public.perfis set papel = case papel when 'professor' then 'controle' else 'pessoa' end;
alter table public.perfis add constraint perfis_papel_check check (papel in ('controle', 'pessoa'));

create table public.redes ( -- cliente: uma Semed ou uma rede particular
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 1 and 80)
);
create table public.escolas (
  id uuid primary key default gen_random_uuid(),
  rede_id uuid not null references public.redes on delete restrict,
  nome text not null check (char_length(nome) between 1 and 80)
);
create table public.turmas (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references public.escolas on delete restrict,
  nome text not null check (char_length(nome) between 1 and 40),
  ano int not null check (ano between 2026 and 2100)
);
create table public.equipe ( -- cada linha é um acesso; a mesma pessoa pode ter vários
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users on delete cascade,
  papel text not null check (papel in ('professor', 'escola', 'rede')),
  turma_id uuid references public.turmas on delete cascade,
  escola_id uuid references public.escolas on delete cascade,
  rede_id uuid references public.redes on delete cascade,
  check ((papel = 'professor') = (turma_id is not null)),
  check ((papel = 'escola') = (escola_id is not null)),
  check ((papel = 'rede') = (rede_id is not null)),
  unique nulls not distinct (usuario_id, turma_id, escola_id, rede_id)
);
create table public.registro ( -- quem fez o quê (só ids, sem nomes)
  id bigint generated always as identity primary key,
  quando timestamptz not null default now(),
  quem uuid,
  acao text not null,
  tabela text not null,
  alvo text
);

alter table public.criancas add column turma_id uuid not null references public.turmas on delete restrict;
alter table public.observacoes add column autor_id uuid default auth.uid() references auth.users on delete set null;
alter table public.tarefas add column turma_id uuid not null references public.turmas on delete cascade,
  drop constraint tarefas_pkey, add primary key (turma_id, id);
alter table public.calendario add column turma_id uuid not null references public.turmas on delete cascade,
  drop constraint calendario_pkey, add primary key (turma_id);
alter table public.ajustes_questoes add column turma_id uuid not null references public.turmas on delete cascade,
  drop constraint ajustes_questoes_pkey, add primary key (turma_id);
create index on public.escolas (rede_id);
create index on public.turmas (escola_id);
create index on public.criancas (turma_id);
create index on public.equipe (turma_id);
create index on public.equipe (escola_id);
create index on public.equipe (rede_id);
create index on public.observacoes (autor_id);

-- ---------- Quem é quem ----------
create function private.sou_controle() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfis where id = (select auth.uid()) and papel = 'controle') $$;
create function private.professor_turma(t uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.equipe where usuario_id = (select auth.uid()) and turma_id = t) $$;
create function private.coordena_escola(e uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.equipe where usuario_id = (select auth.uid()) and escola_id = e) $$;
create function private.coordena_rede(r uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.equipe where usuario_id = (select auth.uid()) and rede_id = r) $$;
create function private.turma_da(c uuid) returns uuid language sql stable security definer set search_path = '' as $$
  select turma_id from public.criancas where id = c $$;
-- Professor da turma ou coordenação da escola dela: veem as crianças pelo nome.
create function private.ensino_turma(t uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select private.professor_turma(t) or private.coordena_escola((select escola_id from public.turmas where id = t)) $$;
create function private.ensino(c uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select private.ensino_turma(private.turma_da(c)) $$;
create function private.familia_turma(t uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.criancas c where c.turma_id = t and (private.sou_responsavel(c.id) or private.sou_aparelho(c.id))) $$;
-- Escola visível na lista: a da minha turma, a que coordeno ou a da rede que coordeno.
create function private.vejo_escola(e uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select private.coordena_escola(e)
    or private.coordena_rede((select rede_id from public.escolas where id = e))
    or exists (select 1 from public.turmas t where t.escola_id = e and private.professor_turma(t.id)) $$;
create function private.vejo_rede(r uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select private.coordena_rede(r) or exists (select 1 from public.escolas e where e.rede_id = r and private.vejo_escola(e.id)) $$;

-- ---------- Regras ----------
alter table public.redes enable row level security;
alter table public.escolas enable row level security;
alter table public.turmas enable row level security;
alter table public.equipe enable row level security;
alter table public.registro enable row level security;
revoke all on all tables in schema public from anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
revoke insert, update, delete on public.registro, public.perfis from authenticated;

-- Cadastros: só o controle mexe.
do $$ declare t text; begin
  foreach t in array array['redes', 'escolas', 'turmas', 'equipe', 'criancas'] loop
    execute format('create policy %1$s_insert on public.%1$I for insert to authenticated with check ((select private.sou_controle()))', t);
    execute format('create policy %1$s_update on public.%1$I for update to authenticated using ((select private.sou_controle())) with check ((select private.sou_controle()))', t);
    execute format('create policy %1$s_delete on public.%1$I for delete to authenticated using ((select private.sou_controle()))', t);
  end loop;
end $$;
create policy perfis_select on public.perfis for select to authenticated using (id = (select auth.uid()) or (select private.sou_controle()));
create policy redes_select on public.redes for select to authenticated using ((select private.sou_controle()) or private.vejo_rede(id));
create policy escolas_select on public.escolas for select to authenticated using ((select private.sou_controle()) or private.vejo_escola(id));
create policy turmas_select on public.turmas for select to authenticated
  using ((select private.sou_controle()) or private.professor_turma(id) or private.coordena_escola(escola_id)
    or private.coordena_rede((select e.rede_id from public.escolas e where e.id = escola_id)));
create policy equipe_select on public.equipe for select to authenticated using (usuario_id = (select auth.uid()) or (select private.sou_controle()));
create policy registro_select on public.registro for select to authenticated using ((select private.sou_controle()));
create policy criancas_select on public.criancas for select to authenticated
  using ((select private.sou_controle()) or private.ensino_turma(turma_id) or private.sou_responsavel(id) or private.sou_aparelho(id));

-- Ligações da família: o controle e quem ensina veem; desligar aparelho, também o professor.
create policy vinculos_select on public.vinculos for select to authenticated
  using (responsavel_id = (select auth.uid()) or (select private.sou_controle()) or private.ensino(crianca_id));
create policy vinculos_delete on public.vinculos for delete to authenticated using ((select private.sou_controle()));
create policy aparelhos_select on public.aparelhos for select to authenticated
  using (usuario_id = (select auth.uid()) or (select private.sou_controle()) or private.ensino(crianca_id) or private.sou_responsavel(crianca_id));
create policy aparelhos_update on public.aparelhos for update to authenticated
  using ((select private.sou_controle()) or private.professor_turma(private.turma_da(crianca_id)))
  with check (desligado_em is not null);
revoke insert, update, delete on public.aparelhos from authenticated;
grant update (desligado_em) on public.aparelhos to authenticated;
create policy convites_select on public.convites for select to authenticated
  using ((select private.sou_controle()) or private.professor_turma(private.turma_da(crianca_id)));
create policy convites_delete on public.convites for delete to authenticated
  using ((select private.sou_controle()) or private.professor_turma(private.turma_da(crianca_id)));
create policy consentimentos_select on public.consentimentos for select to authenticated
  using (responsavel_id = (select auth.uid()) or (select private.sou_controle()) or private.ensino(crianca_id));
create policy consentimentos_insert on public.consentimentos for insert to authenticated
  with check (responsavel_id = (select auth.uid()) and private.sou_responsavel(crianca_id));
create policy consentimentos_update on public.consentimentos for update to authenticated
  using (responsavel_id = (select auth.uid()) and cancelado_em is null)
  with check (responsavel_id = (select auth.uid()) and cancelado_em is not null);

-- Desempenho: nem o controle nem a rede leem. O progresso completo é só da família.
create policy relatorios_select on public.relatorios for select to authenticated
  using (private.ensino(crianca_id) or private.sou_responsavel(crianca_id) or private.sou_aparelho(crianca_id));
create policy relatorios_insert on public.relatorios for insert to authenticated
  with check (private.sou_aparelho(crianca_id) and private.tem_consentimento(crianca_id));
create policy relatorios_update on public.relatorios for update to authenticated
  using (private.sou_aparelho(crianca_id)) with check (private.sou_aparelho(crianca_id) and private.tem_consentimento(crianca_id));
create policy progresso_select on public.progresso for select to authenticated
  using (private.sou_responsavel(crianca_id) or private.sou_aparelho(crianca_id));
create policy progresso_insert on public.progresso for insert to authenticated
  with check (private.sou_aparelho(crianca_id) and private.tem_consentimento(crianca_id));
create policy progresso_update on public.progresso for update to authenticated
  using (private.sou_aparelho(crianca_id)) with check (private.sou_aparelho(crianca_id) and private.tem_consentimento(crianca_id));

-- Observação privada: só os professores da turma. Compartilhada: também coordenação e família. Só o autor muda.
create policy observacoes_select on public.observacoes for select to authenticated
  using (private.professor_turma(private.turma_da(crianca_id))
    or (compartilhada and (private.ensino(crianca_id) or private.sou_responsavel(crianca_id))));
create policy observacoes_insert on public.observacoes for insert to authenticated
  with check (autor_id = (select auth.uid()) and private.professor_turma(private.turma_da(crianca_id)) and private.tem_consentimento(crianca_id));
create policy observacoes_update on public.observacoes for update to authenticated
  using (autor_id = (select auth.uid()) and private.professor_turma(private.turma_da(crianca_id)))
  with check (autor_id = (select auth.uid()) and private.professor_turma(private.turma_da(crianca_id)) and private.tem_consentimento(crianca_id));
create policy observacoes_delete on public.observacoes for delete to authenticated
  using (autor_id = (select auth.uid()) and private.professor_turma(private.turma_da(crianca_id)));

-- Da turma: o professor escreve; coordenação e família leem (tarefa com nome, só a própria criança).
create policy tarefas_select on public.tarefas for select to authenticated
  using (private.ensino_turma(turma_id) or (crianca_id is null and private.familia_turma(turma_id))
    or private.sou_responsavel(crianca_id) or private.sou_aparelho(crianca_id));
create policy tarefas_insert on public.tarefas for insert to authenticated
  with check (private.professor_turma(turma_id) and (crianca_id is null or private.turma_da(crianca_id) = turma_id));
create policy tarefas_update on public.tarefas for update to authenticated
  using (private.professor_turma(turma_id))
  with check (private.professor_turma(turma_id) and (crianca_id is null or private.turma_da(crianca_id) = turma_id));
create policy tarefas_delete on public.tarefas for delete to authenticated using (private.professor_turma(turma_id));
do $$ declare t text; begin
  foreach t in array array['calendario', 'ajustes_questoes'] loop
    execute format('create policy %1$s_select on public.%1$I for select to authenticated using (private.ensino_turma(turma_id) or private.familia_turma(turma_id))', t);
    execute format('create policy %1$s_insert on public.%1$I for insert to authenticated with check (private.professor_turma(turma_id))', t);
    execute format('create policy %1$s_update on public.%1$I for update to authenticated using (private.professor_turma(turma_id)) with check (private.professor_turma(turma_id))', t);
    execute format('create policy %1$s_delete on public.%1$I for delete to authenticated using (private.professor_turma(turma_id))', t);
  end loop;
end $$;

-- ---------- Registro automático ----------
create function private.anotar() returns trigger language plpgsql security definer set search_path = '' as $$
declare l jsonb := to_jsonb(case when tg_op = 'DELETE' then old else new end);
begin
  insert into public.registro (quem, acao, tabela, alvo)
  values (auth.uid(), lower(tg_op), tg_table_name, coalesce(l ->> 'id', l ->> 'crianca_id'));
  return null;
end $$;
do $$ declare t text; begin
  foreach t in array array['redes', 'escolas', 'turmas', 'equipe', 'criancas', 'vinculos', 'aparelhos', 'convites', 'consentimentos'] loop
    execute format('create trigger anotar after insert or update or delete on public.%I for each row execute function private.anotar()', t);
  end loop;
end $$;

-- ---------- Códigos: agora o controle ou o professor da turma ----------
create or replace function public.criar_convite(p_crianca uuid, p_tipo text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  letras constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- sem O/0 e I/1
  acaso bytea := extensions.gen_random_bytes(8);
  codigo text := '';
begin
  if not (private.sou_controle() or private.professor_turma(private.turma_da(p_crianca))) then
    raise exception 'sem permissão para gerar códigos desta criança';
  end if;
  for i in 0..7 loop codigo := codigo || substr(letras, (get_byte(acaso, i) % 32) + 1, 1); end loop;
  insert into public.convites (codigo_hash, crianca_id, tipo, expira_em)
  values (private.resumo_codigo(codigo), p_crianca, p_tipo, now() + interval '7 days');
  return codigo;
end $$;
create or replace function public.usar_convite(p_codigo text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  eu uuid := auth.uid();
  sem_email boolean := coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false);
  c public.convites;
begin
  if eu is null then raise exception 'entre antes de usar o código'; end if;
  update public.convites set usado_em = now()
   where codigo_hash = private.resumo_codigo(p_codigo) and usado_em is null and expira_em > now()
  returning * into c;
  -- A recusa desfaz o "usado" e é sempre igual (não revela se o código existe).
  if c.id is null or (c.tipo = 'aparelho') <> sem_email then raise exception 'código inválido ou vencido'; end if;
  if c.tipo = 'aparelho' then
    insert into public.aparelhos (usuario_id, crianca_id) values (eu, c.crianca_id)
    on conflict (usuario_id) do update set crianca_id = excluded.crianca_id, desligado_em = null;
  else
    insert into public.perfis (id, papel) values (eu, 'pessoa') on conflict (id) do nothing;
    insert into public.vinculos (responsavel_id, crianca_id) values (eu, c.crianca_id) on conflict do nothing;
  end if;
  return c.crianca_id;
end $$;
revoke all on all functions in schema private from public, anon;
grant execute on all functions in schema private to authenticated;
revoke all on function private.anotar() from authenticated;
