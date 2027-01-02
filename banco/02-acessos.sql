-- Bora Estudar! · regras de acesso (PLANO-BANCO.md §4). Quem não está aqui, não passa.
create schema if not exists private;
grant usage on schema private to authenticated;

create function private.eh_professor() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.perfis where id = (select auth.uid()) and papel = 'professor') $$;
create function private.sou_responsavel(c uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.vinculos where crianca_id = c and responsavel_id = (select auth.uid())) $$;
create function private.sou_aparelho(c uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.aparelhos where crianca_id = c and usuario_id = (select auth.uid()) and desligado_em is null) $$;
-- Alguém de alguma família (responsável ou aparelho ligado): lê calendário e ajustes.
create function private.sou_familia() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.vinculos where responsavel_id = (select auth.uid()))
    or exists (select 1 from public.aparelhos where usuario_id = (select auth.uid()) and desligado_em is null) $$;
-- Vale o aceite de um responsável que continua ligado à criança e não cancelou.
create function private.tem_consentimento(c uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.consentimentos s join public.vinculos v using (crianca_id, responsavel_id)
    where s.crianca_id = c and s.cancelado_em is null) $$;
revoke all on all functions in schema private from public;
grant execute on all functions in schema private to authenticated;
alter table public.perfis enable row level security;
revoke all on public.perfis from anon;
alter table public.criancas enable row level security;
revoke all on public.criancas from anon;
alter table public.vinculos enable row level security;
revoke all on public.vinculos from anon;
alter table public.aparelhos enable row level security;
revoke all on public.aparelhos from anon;
alter table public.convites enable row level security;
revoke all on public.convites from anon;
alter table public.consentimentos enable row level security;
revoke all on public.consentimentos from anon;
alter table public.relatorios enable row level security;
revoke all on public.relatorios from anon;
alter table public.progresso enable row level security;
revoke all on public.progresso from anon;
alter table public.tarefas enable row level security;
revoke all on public.tarefas from anon;
alter table public.calendario enable row level security;
revoke all on public.calendario from anon;
alter table public.ajustes_questoes enable row level security;
revoke all on public.ajustes_questoes from anon;
alter table public.observacoes enable row level security;
revoke all on public.observacoes from anon;
create policy perfis_select on public.perfis for select to authenticated
  using (id = (select auth.uid()) or (select private.eh_professor()));
create policy criancas_select on public.criancas for select to authenticated
  using ((select private.eh_professor()) or private.sou_responsavel(id) or private.sou_aparelho(id));
create policy criancas_insert on public.criancas for insert to authenticated
  with check ((select private.eh_professor()));
create policy criancas_update on public.criancas for update to authenticated
  using ((select private.eh_professor()))
  with check ((select private.eh_professor()));
create policy criancas_delete on public.criancas for delete to authenticated
  using ((select private.eh_professor()));
create policy vinculos_select on public.vinculos for select to authenticated
  using ((select private.eh_professor()) or responsavel_id = (select auth.uid()));
create policy vinculos_delete on public.vinculos for delete to authenticated
  using ((select private.eh_professor()));
create policy aparelhos_select on public.aparelhos for select to authenticated
  using ((select private.eh_professor()) or usuario_id = (select auth.uid()) or private.sou_responsavel(crianca_id));
create policy aparelhos_update on public.aparelhos for update to authenticated
  using ((select private.eh_professor()))
  with check ((select private.eh_professor()));
create policy aparelhos_delete on public.aparelhos for delete to authenticated
  using ((select private.eh_professor()));
create policy convites_select on public.convites for select to authenticated
  using ((select private.eh_professor()));
create policy convites_delete on public.convites for delete to authenticated
  using ((select private.eh_professor()));
create policy consentimentos_select on public.consentimentos for select to authenticated
  using ((select private.eh_professor()) or responsavel_id = (select auth.uid()));
create policy consentimentos_insert on public.consentimentos for insert to authenticated
  with check (responsavel_id = (select auth.uid()) and private.sou_responsavel(crianca_id));
create policy consentimentos_update on public.consentimentos for update to authenticated
  using (responsavel_id = (select auth.uid()) and cancelado_em is null)
  with check (responsavel_id = (select auth.uid()) and cancelado_em is not null);
create policy relatorios_select on public.relatorios for select to authenticated
  using ((select private.eh_professor()) or private.sou_responsavel(crianca_id) or private.sou_aparelho(crianca_id));
create policy relatorios_insert on public.relatorios for insert to authenticated
  with check (private.sou_aparelho(crianca_id) and private.tem_consentimento(crianca_id));
create policy relatorios_update on public.relatorios for update to authenticated
  using (private.sou_aparelho(crianca_id))
  with check (private.sou_aparelho(crianca_id) and private.tem_consentimento(crianca_id));
create policy relatorios_delete on public.relatorios for delete to authenticated
  using ((select private.eh_professor()));
create policy progresso_select on public.progresso for select to authenticated
  using ((select private.eh_professor()) or private.sou_responsavel(crianca_id) or private.sou_aparelho(crianca_id));
create policy progresso_insert on public.progresso for insert to authenticated
  with check (private.sou_aparelho(crianca_id) and private.tem_consentimento(crianca_id));
create policy progresso_update on public.progresso for update to authenticated
  using (private.sou_aparelho(crianca_id))
  with check (private.sou_aparelho(crianca_id) and private.tem_consentimento(crianca_id));
create policy progresso_delete on public.progresso for delete to authenticated
  using ((select private.eh_professor()));
create policy tarefas_select on public.tarefas for select to authenticated
  using ((select private.eh_professor()) or (crianca_id is null and (select private.sou_familia())) or private.sou_responsavel(crianca_id) or private.sou_aparelho(crianca_id));
create policy tarefas_insert on public.tarefas for insert to authenticated
  with check ((select private.eh_professor()));
create policy tarefas_update on public.tarefas for update to authenticated
  using ((select private.eh_professor()))
  with check ((select private.eh_professor()));
create policy tarefas_delete on public.tarefas for delete to authenticated
  using ((select private.eh_professor()));
create policy calendario_select on public.calendario for select to authenticated
  using ((select private.eh_professor()) or (select private.sou_familia()));
create policy calendario_insert on public.calendario for insert to authenticated
  with check ((select private.eh_professor()));
create policy calendario_update on public.calendario for update to authenticated
  using ((select private.eh_professor()))
  with check ((select private.eh_professor()));
create policy calendario_delete on public.calendario for delete to authenticated
  using ((select private.eh_professor()));
create policy ajustes_questoes_select on public.ajustes_questoes for select to authenticated
  using ((select private.eh_professor()) or (select private.sou_familia()));
create policy ajustes_questoes_insert on public.ajustes_questoes for insert to authenticated
  with check ((select private.eh_professor()));
create policy ajustes_questoes_update on public.ajustes_questoes for update to authenticated
  using ((select private.eh_professor()))
  with check ((select private.eh_professor()));
create policy ajustes_questoes_delete on public.ajustes_questoes for delete to authenticated
  using ((select private.eh_professor()));
create policy observacoes_select on public.observacoes for select to authenticated
  using ((select private.eh_professor()) or (compartilhada and private.sou_responsavel(crianca_id)));
create policy observacoes_insert on public.observacoes for insert to authenticated
  with check ((select private.eh_professor()) and private.tem_consentimento(crianca_id));
create policy observacoes_update on public.observacoes for update to authenticated
  using ((select private.eh_professor()))
  with check ((select private.eh_professor()) and private.tem_consentimento(crianca_id));
create policy observacoes_delete on public.observacoes for delete to authenticated
  using ((select private.eh_professor()));

-- Consentimento: a data do aceite é do servidor, e depois só se pode cancelar.
revoke insert, update, delete on public.consentimentos from authenticated;
grant insert (crianca_id, responsavel_id, versao), update (cancelado_em) on public.consentimentos to authenticated;
