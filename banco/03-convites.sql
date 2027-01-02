-- Bora Estudar! · códigos de convite. O professor gera; a família usa uma vez.
create function private.resumo_codigo(codigo text) returns text language sql immutable set search_path = '' as $$
  select encode(sha256(convert_to(upper(regexp_replace(codigo, '[^A-Za-z0-9]', '', 'g')), 'UTF8')), 'hex') $$;

create function public.criar_convite(p_crianca uuid, p_tipo text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  letras constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- sem O/0 e I/1
  acaso bytea := extensions.gen_random_bytes(8);
  codigo text := '';
begin
  if not private.eh_professor() then raise exception 'só o professor gera códigos'; end if;
  for i in 0..7 loop codigo := codigo || substr(letras, (get_byte(acaso, i) % 32) + 1, 1); end loop;
  insert into public.convites (codigo_hash, crianca_id, tipo, expira_em)
  values (private.resumo_codigo(codigo), p_crianca, p_tipo, now() + interval '7 days');
  return codigo;
end $$;

create function public.usar_convite(p_codigo text) returns uuid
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
  -- Qualquer recusa desfaz o "usado" e devolve a mesma resposta (não revela se o código existe).
  if c.id is null or (c.tipo = 'aparelho') <> sem_email
     or exists (select 1 from public.perfis where id = eu and papel = 'professor') then
    raise exception 'código inválido ou vencido';
  end if;
  if c.tipo = 'aparelho' then
    insert into public.aparelhos (usuario_id, crianca_id) values (eu, c.crianca_id)
    on conflict (usuario_id) do update set crianca_id = excluded.crianca_id, desligado_em = null;
  else
    insert into public.perfis (id, papel) values (eu, 'responsavel') on conflict (id) do nothing;
    insert into public.vinculos (responsavel_id, crianca_id) values (eu, c.crianca_id) on conflict do nothing;
  end if;
  return c.crianca_id;
end $$;

revoke all on function private.resumo_codigo(text) from public;
revoke all on function public.criar_convite(uuid, text), public.usar_convite(text) from public, anon;
grant execute on function public.criar_convite(uuid, text), public.usar_convite(text) to authenticated;
