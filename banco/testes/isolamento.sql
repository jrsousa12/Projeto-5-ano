-- Prova das regras de acesso. Rodar inteiro no banco (SQL Editor ou execute_sql).
-- NADA fica gravado: o bloco termina sempre em erro de propósito, o que desfaz tudo.
--   "RESULTADO: N verificações OK"  → passou.   "FALHOU: ..." → alguma regra está aberta.
do $teste$
declare
  prof uuid := gen_random_uuid(); pai uuid := gen_random_uuid(); mae uuid := gen_random_uuid();
  tab uuid := gen_random_uuid(); estranho uuid := gen_random_uuid();
  lia uuid; bia uuid; cod_pai text; cod_mae text; cod_tab text; n int; ok int := 0;
begin
  insert into auth.users (id) values (prof), (pai), (mae), (tab), (estranho);
  insert into public.perfis (id, papel) values (prof, 'professor');
  perform set_config('role', 'authenticated', true);

  -- Professor cadastra duas crianças inventadas e gera os códigos.
  perform set_config('request.jwt.claims', json_build_object('sub', prof, 'role', 'authenticated')::text, true);
  insert into public.criancas (primeiro_nome) values ('Lia') returning id into lia;
  insert into public.criancas (primeiro_nome) values ('Bia') returning id into bia;
  cod_pai := public.criar_convite(lia, 'responsavel');
  cod_mae := public.criar_convite(bia, 'responsavel');
  cod_tab := public.criar_convite(lia, 'aparelho');
  insert into public.tarefas (id, crianca_id, dados) values ('t-todas', null, '{}'), ('t-bia', bia, '{}');
  insert into public.calendario (id, dados) values ('c1', '{}');

  -- Estranho (conta criada por conta própria) não vê nada nem vira professor.
  perform set_config('request.jwt.claims', json_build_object('sub', estranho, 'role', 'authenticated')::text, true);
  select (select count(*) from public.criancas) + (select count(*) from public.tarefas)
       + (select count(*) from public.calendario) + (select count(*) from public.convites) into n;
  if n <> 0 then raise exception 'FALHOU: estranho vê % linhas', n; end if; ok := ok + 1;
  begin insert into public.perfis (id, papel) values (estranho, 'professor');
    raise exception 'FALHOU: estranho virou professor';
  exception when insufficient_privilege then ok := ok + 1; end;
  begin perform public.criar_convite(lia, 'responsavel'); raise exception 'FALHOU: estranho gerou código';
  exception when raise_exception then if sqlerrm like 'FALHOU%' then raise; end if; ok := ok + 1; end;
  begin insert into public.vinculos values (estranho, lia); raise exception 'FALHOU: estranho se ligou sem código';
  exception when insufficient_privilege or foreign_key_violation then ok := ok + 1; end;

  -- Pai usa o código da Lia; a mãe, o da Bia (com letras minúsculas e hífen).
  perform set_config('request.jwt.claims', json_build_object('sub', pai, 'role', 'authenticated')::text, true);
  if public.usar_convite(cod_pai) <> lia then raise exception 'FALHOU: convite do pai'; end if; ok := ok + 1;
  perform set_config('request.jwt.claims', json_build_object('sub', mae, 'role', 'authenticated')::text, true);
  perform public.usar_convite(lower(substr(cod_mae, 1, 4) || '-' || substr(cod_mae, 5))); ok := ok + 1;
  begin perform public.usar_convite(cod_pai); raise exception 'FALHOU: código usado duas vezes';
  exception when raise_exception then if sqlerrm like 'FALHOU%' then raise; end if; ok := ok + 1; end;

  -- Código de aparelho não serve para conta com e-mail (e continua valendo depois da recusa).
  begin perform public.usar_convite(cod_tab); raise exception 'FALHOU: responsável usou código de aparelho';
  exception when raise_exception then if sqlerrm like 'FALHOU%' then raise; end if; ok := ok + 1; end;
  perform set_config('request.jwt.claims', json_build_object('sub', tab, 'role', 'authenticated', 'is_anonymous', true)::text, true);
  perform public.usar_convite(cod_tab); ok := ok + 1;

  -- Sem consentimento, o aparelho não grava.
  begin insert into public.relatorios (crianca_id, dia, dados) values (lia, current_date, '{}');
    raise exception 'FALHOU: gravou sem consentimento';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- A mãe não consente pela Lia; o pai consente.
  perform set_config('request.jwt.claims', json_build_object('sub', mae, 'role', 'authenticated')::text, true);
  begin insert into public.consentimentos (crianca_id, responsavel_id, versao) values (lia, mae, 'v1');
    raise exception 'FALHOU: consentiu por filho dos outros';
  exception when insufficient_privilege then ok := ok + 1; end;
  perform set_config('request.jwt.claims', json_build_object('sub', pai, 'role', 'authenticated')::text, true);
  insert into public.consentimentos (crianca_id, responsavel_id, versao) values (lia, pai, 'v1'); ok := ok + 1;

  -- Aparelho grava o da própria criança, não o da outra, e não vê a outra.
  perform set_config('request.jwt.claims', json_build_object('sub', tab, 'role', 'authenticated', 'is_anonymous', true)::text, true);
  insert into public.relatorios (crianca_id, dia, dados) values (lia, current_date, '{}');
  insert into public.progresso (crianca_id, dados) values (lia, '{}'); ok := ok + 1;
  begin insert into public.relatorios (crianca_id, dia, dados) values (bia, current_date, '{}');
    raise exception 'FALHOU: aparelho gravou em outra criança';
  exception when insufficient_privilege then ok := ok + 1; end;
  select count(*) into n from public.criancas where id = bia; if n <> 0 then raise exception 'FALHOU: aparelho vê outra criança'; end if; ok := ok + 1;
  select count(*) into n from public.tarefas; if n <> 1 then raise exception 'FALHOU: aparelho vê % tarefas', n; end if; ok := ok + 1;

  -- Professor: vê tudo e escreve observações (só de quem tem consentimento).
  perform set_config('request.jwt.claims', json_build_object('sub', prof, 'role', 'authenticated')::text, true);
  select count(*) into n from public.criancas where id in (lia, bia); if n <> 2 then raise exception 'FALHOU: professor não vê todas'; end if; ok := ok + 1;
  insert into public.observacoes (crianca_id, texto, compartilhada) values (lia, 'privada', false), (lia, 'para os pais', true); ok := ok + 1;
  begin insert into public.observacoes (crianca_id, texto) values (bia, 'x'); raise exception 'FALHOU: observação sem consentimento';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- Pai vê só a Lia e só a observação compartilhada.
  perform set_config('request.jwt.claims', json_build_object('sub', pai, 'role', 'authenticated')::text, true);
  select count(*) into n from public.criancas; if n <> 1 then raise exception 'FALHOU: pai vê % crianças', n; end if; ok := ok + 1;
  select count(*) into n from public.relatorios; if n <> 1 then raise exception 'FALHOU: pai não vê o relatório da filha'; end if; ok := ok + 1;
  select count(*) into n from public.observacoes; if n <> 1 then raise exception 'FALHOU: pai vê % observações', n; end if; ok := ok + 1;

  -- Mãe não vê nada da Lia.
  perform set_config('request.jwt.claims', json_build_object('sub', mae, 'role', 'authenticated')::text, true);
  select (select count(*) from public.relatorios) + (select count(*) from public.progresso)
       + (select count(*) from public.observacoes) + (select count(*) from public.consentimentos)
       + (select count(*) from public.criancas where id = lia) + (select count(*) from public.aparelhos) into n;
  if n <> 0 then raise exception 'FALHOU: mãe vê % linhas da outra família', n; end if; ok := ok + 1;
  delete from public.criancas where id = lia; get diagnostics n = row_count;
  if n <> 0 then raise exception 'FALHOU: responsável apagou criança'; end if; ok := ok + 1;

  -- Cancelado o consentimento, para de gravar; e não dá para "descancelar".
  perform set_config('request.jwt.claims', json_build_object('sub', pai, 'role', 'authenticated')::text, true);
  update public.consentimentos set cancelado_em = now() where crianca_id = lia;
  update public.consentimentos set cancelado_em = null where crianca_id = lia; get diagnostics n = row_count;
  if n <> 0 then raise exception 'FALHOU: descancelou'; end if; ok := ok + 1;
  perform set_config('request.jwt.claims', json_build_object('sub', tab, 'role', 'authenticated', 'is_anonymous', true)::text, true);
  begin update public.progresso set dados = '{"x":1}' where crianca_id = lia;
    raise exception 'FALHOU: gravou após cancelar';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- Aparelho desligado pelo professor não vê mais nada.
  perform set_config('request.jwt.claims', json_build_object('sub', prof, 'role', 'authenticated')::text, true);
  update public.aparelhos set desligado_em = now() where usuario_id = tab;
  perform set_config('request.jwt.claims', json_build_object('sub', tab, 'role', 'authenticated', 'is_anonymous', true)::text, true);
  select (select count(*) from public.criancas) + (select count(*) from public.relatorios) + (select count(*) from public.tarefas) into n;
  if n <> 0 then raise exception 'FALHOU: aparelho desligado vê % linhas', n; end if; ok := ok + 1;

  -- Sem login (chave pública sozinha): nenhuma tabela.
  perform set_config('role', 'anon', true);
  begin select count(*) into n from public.criancas; raise exception 'FALHOU: anônimo lê a tabela';
  exception when insufficient_privilege then ok := ok + 1; end;

  raise exception 'RESULTADO: % verificações OK', ok;
end $teste$;
