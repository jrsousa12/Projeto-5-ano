-- Prova das regras de acesso. Rodar inteiro no banco (SQL Editor ou execute_sql).
-- NADA fica gravado: o bloco termina sempre em erro de propósito, o que desfaz tudo.
--   "RESULTADO: N verificações OK"  → passou.   "FALHOU: ..." → alguma regra está aberta.
do $teste$
declare
  -- Pessoas inventadas
  dono uuid := gen_random_uuid(); prof_a uuid := gen_random_uuid(); dupla_a uuid := gen_random_uuid(); prof_b uuid := gen_random_uuid();
  coord_1 uuid := gen_random_uuid(); coord_12 uuid := gen_random_uuid(); semed uuid := gen_random_uuid(); outra_rede uuid := gen_random_uuid();
  pai uuid := gen_random_uuid(); mae uuid := gen_random_uuid(); tab uuid := gen_random_uuid(); estranho uuid := gen_random_uuid();
  k constant text := 'request.jwt.claims';
  r1 uuid; r2 uuid; e1 uuid; e2 uuid; e3 uuid; ta uuid; tb uuid; tc uuid; lia uuid; bia uuid; gil uuid;
  cod_pai text; cod_mae text; cod_tab text; cod_prof text; n int; ok int := 0; u uuid;
begin
  insert into auth.users (id) values (dono), (prof_a), (dupla_a), (prof_b), (coord_1), (coord_12), (semed), (outra_rede), (pai), (mae), (tab), (estranho);
  insert into public.perfis (id, papel) values (dono, 'controle');
  perform set_config('role', 'authenticated', true);

  -- CONTROLE cadastra: rede 1 (escolas 1 e 2) e rede 2 (escola 3).
  perform set_config(k, json_build_object('sub', dono)::text, true);
  insert into public.redes (nome) values ('Rede 1') returning id into r1;
  insert into public.redes (nome) values ('Rede 2') returning id into r2;
  insert into public.escolas (rede_id, nome) values (r1, 'Escola 1') returning id into e1;
  insert into public.escolas (rede_id, nome) values (r1, 'Escola 2') returning id into e2;
  insert into public.escolas (rede_id, nome) values (r2, 'Escola 3') returning id into e3;
  insert into public.turmas (escola_id, nome, ano) values (e1, 'A', 2027) returning id into ta;
  insert into public.turmas (escola_id, nome, ano) values (e2, 'B', 2027) returning id into tb;
  insert into public.turmas (escola_id, nome, ano) values (e3, 'C', 2027) returning id into tc;
  insert into public.criancas (primeiro_nome, turma_id) values ('Lia', ta) returning id into lia;
  insert into public.criancas (primeiro_nome, turma_id) values ('Bia', tb) returning id into bia;
  insert into public.criancas (primeiro_nome, turma_id) values ('Gil', tc) returning id into gil;
  insert into public.equipe (usuario_id, papel, turma_id) values (prof_a, 'professor', ta), (dupla_a, 'professor', ta), (prof_b, 'professor', tb);
  insert into public.equipe (usuario_id, papel, escola_id) values (coord_1, 'escola', e1), (coord_12, 'escola', e1), (coord_12, 'escola', e2);
  insert into public.equipe (usuario_id, papel, rede_id) values (semed, 'rede', r1), (outra_rede, 'rede', r2);
  cod_mae := public.criar_convite(bia, 'responsavel');
  ok := ok + 1;
  begin insert into public.equipe (usuario_id, papel, turma_id) values (estranho, 'rede', ta); raise exception 'FALHOU: papel de rede com turma';
  exception when check_violation then ok := ok + 1; end;

  -- PROFESSOR gera códigos só da própria turma.
  perform set_config(k, json_build_object('sub', prof_a)::text, true);
  cod_pai := public.criar_convite(lia, 'responsavel'); cod_tab := public.criar_convite(lia, 'aparelho'); cod_prof := public.criar_convite(lia, 'responsavel');
  begin perform public.criar_convite(bia, 'responsavel'); raise exception 'FALHOU: professor gerou código de outra turma';
  exception when raise_exception then if sqlerrm like 'FALHOU%' then raise; end if; ok := ok + 1; end;

  -- ESTRANHO não vê nada, não vira nada.
  perform set_config(k, json_build_object('sub', estranho)::text, true);
  select (select count(*) from public.redes) + (select count(*) from public.escolas) + (select count(*) from public.turmas) + (select count(*) from public.criancas)
    + (select count(*) from public.equipe) + (select count(*) from public.convites) + (select count(*) from public.registro) + (select count(*) from public.perfis) into n;
  if n <> 0 then raise exception 'FALHOU: estranho vê % linhas', n; end if; ok := ok + 1;
  begin insert into public.perfis (id, papel) values (estranho, 'controle'); raise exception 'FALHOU: estranho virou controle';
  exception when insufficient_privilege then ok := ok + 1; end;
  begin insert into public.vinculos values (estranho, lia); raise exception 'FALHOU: estranho se ligou sem código';
  exception when insufficient_privilege or foreign_key_violation then ok := ok + 1; end;

  -- Só o CONTROLE cadastra: ninguém da equipe se promove, cria ou apaga.
  foreach u in array array[estranho, prof_a, coord_1, semed] loop
    perform set_config(k, json_build_object('sub', u)::text, true);
    begin insert into public.equipe (usuario_id, papel, turma_id) values (u, 'professor', tc); raise exception 'FALHOU: alguém se deu acesso';
    exception when insufficient_privilege then ok := ok + 1; end;
    begin insert into public.criancas (primeiro_nome, turma_id) values ('X', ta); raise exception 'FALHOU: alguém cadastrou criança';
    exception when insufficient_privilege then ok := ok + 1; end;
    delete from public.criancas; get diagnostics n = row_count; if n <> 0 then raise exception 'FALHOU: alguém apagou criança'; end if;
    delete from public.equipe; get diagnostics n = row_count; if n <> 0 then raise exception 'FALHOU: alguém removeu acesso'; end if; ok := ok + 1;
  end loop;

  -- CÓDIGOS da família.
  perform set_config(k, json_build_object('sub', pai)::text, true);
  if public.usar_convite(cod_pai) <> lia then raise exception 'FALHOU: convite do pai'; end if; ok := ok + 1;
  perform set_config(k, json_build_object('sub', mae)::text, true);
  perform public.usar_convite(lower(substr(cod_mae, 1, 4) || '-' || substr(cod_mae, 5))); ok := ok + 1;
  begin perform public.usar_convite(cod_pai); raise exception 'FALHOU: código usado duas vezes';
  exception when raise_exception then if sqlerrm like 'FALHOU%' then raise; end if; ok := ok + 1; end;
  begin perform public.usar_convite(cod_tab); raise exception 'FALHOU: responsável usou código de aparelho';
  exception when raise_exception then if sqlerrm like 'FALHOU%' then raise; end if; ok := ok + 1; end;
  perform set_config(k, json_build_object('sub', tab, 'is_anonymous', true)::text, true);
  perform public.usar_convite(cod_tab); ok := ok + 1;

  -- CONSENTIMENTO: sem ele não grava; só o próprio responsável aceita.
  begin insert into public.relatorios (crianca_id, dia, dados) values (lia, current_date, '{}'); raise exception 'FALHOU: gravou sem consentimento';
  exception when insufficient_privilege then ok := ok + 1; end;
  perform set_config(k, json_build_object('sub', mae)::text, true);
  begin insert into public.consentimentos (crianca_id, responsavel_id, versao) values (lia, mae, 'v1'); raise exception 'FALHOU: consentiu por filho dos outros';
  exception when insufficient_privilege then ok := ok + 1; end;
  perform set_config(k, json_build_object('sub', pai)::text, true);
  insert into public.consentimentos (crianca_id, responsavel_id, versao) values (lia, pai, 'v1');
  perform set_config(k, json_build_object('sub', tab, 'is_anonymous', true)::text, true);
  insert into public.relatorios (crianca_id, dia, dados) values (lia, current_date, '{}');
  insert into public.progresso (crianca_id, dados) values (lia, '{}'); ok := ok + 1;
  begin insert into public.relatorios (crianca_id, dia, dados) values (bia, current_date, '{}'); raise exception 'FALHOU: aparelho gravou em outra criança';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- PROFESSOR: tarefa, calendário e observações só na própria turma.
  perform set_config(k, json_build_object('sub', prof_a)::text, true);
  insert into public.tarefas (id, turma_id, crianca_id, dados) values ('t1', ta, null, '{}'), ('t2', ta, lia, '{}');
  insert into public.calendario (id, turma_id, dados) values ('c1', ta, '{}');
  insert into public.observacoes (crianca_id, texto, compartilhada) values (lia, 'privada', false), (lia, 'para a família', true); ok := ok + 1;
  begin insert into public.tarefas (id, turma_id, dados) values ('t3', tb, '{}'); raise exception 'FALHOU: tarefa em outra turma';
  exception when insufficient_privilege then ok := ok + 1; end;
  begin insert into public.tarefas (id, turma_id, crianca_id, dados) values ('t4', ta, bia, '{}'); raise exception 'FALHOU: tarefa para criança de outra turma';
  exception when insufficient_privilege then ok := ok + 1; end;
  select count(*) into n from public.criancas; if n <> 1 then raise exception 'FALHOU: professor vê % crianças', n; end if; ok := ok + 1;
  select count(*) into n from public.progresso; if n <> 0 then raise exception 'FALHOU: professor lê o progresso completo'; end if; ok := ok + 1;

  -- DUPLA da turma vê tudo da turma, mas não muda a observação do outro.
  perform set_config(k, json_build_object('sub', dupla_a)::text, true);
  select (select count(*) from public.relatorios) * 100 + (select count(*) from public.observacoes) into n; if n <> 102 then raise exception 'FALHOU: segundo professor (%)', n; end if; ok := ok + 1;
  update public.observacoes set texto = 'x'; get diagnostics n = row_count; if n <> 0 then raise exception 'FALHOU: mudou observação do outro'; end if; ok := ok + 1;

  -- PROFESSOR de outra turma não vê nada da Lia.
  perform set_config(k, json_build_object('sub', prof_b)::text, true);
  select (select count(*) from public.relatorios) + (select count(*) from public.observacoes) + (select count(*) from public.tarefas) + (select count(*) from public.calendario)
    + (select count(*) from public.criancas where id <> bia) + (select count(*) from public.turmas where id <> tb) + (select count(*) from public.consentimentos) into n;
  if n <> 0 then raise exception 'FALHOU: professor vê % linhas de outra turma', n; end if; ok := ok + 1;

  -- COORDENAÇÃO ESCOLAR: uma escola, ou mais de uma; sem observação privada; não escreve.
  perform set_config(k, json_build_object('sub', coord_1)::text, true);
  select (select count(*) from public.criancas) * 100 + (select count(*) from public.relatorios) * 10 + (select count(*) from public.observacoes) into n;
  if n <> 111 then raise exception 'FALHOU: coordenação da escola 1 (%)', n; end if; ok := ok + 1;
  begin insert into public.observacoes (crianca_id, texto) values (lia, 'x'); raise exception 'FALHOU: coordenação escreveu';
  exception when insufficient_privilege then ok := ok + 1; end;
  perform set_config(k, json_build_object('sub', coord_12)::text, true);
  select count(*) into n from public.criancas where id in (lia, bia); if n <> 2 then raise exception 'FALHOU: coordenação de duas escolas'; end if;
  select count(*) into n from public.criancas where id = gil; if n <> 0 then raise exception 'FALHOU: coordenação vê outra rede'; end if; ok := ok + 1;

  -- SEMED: escolas e turmas da própria rede; nenhuma criança, relatório ou observação.
  perform set_config(k, json_build_object('sub', semed)::text, true);
  select (select count(*) from public.escolas) * 10 + (select count(*) from public.turmas) into n; if n <> 22 then raise exception 'FALHOU: Semed vê a rede errada (%)', n; end if; ok := ok + 1;
  select (select count(*) from public.criancas) + (select count(*) from public.relatorios) + (select count(*) from public.progresso) + (select count(*) from public.observacoes)
    + (select count(*) from public.vinculos) + (select count(*) from public.consentimentos) + (select count(*) from public.aparelhos) into n;
  if n <> 0 then raise exception 'FALHOU: Semed vê % linhas de crianças', n; end if; ok := ok + 1;
  perform set_config(k, json_build_object('sub', outra_rede)::text, true);
  select count(*) into n from public.escolas where id in (e1, e2); if n <> 0 then raise exception 'FALHOU: uma rede vê a outra'; end if; ok := ok + 1;

  -- CONTROLE: vê cadastros e registro; não lê desempenho nem observações.
  perform set_config(k, json_build_object('sub', dono)::text, true);
  select count(*) into n from public.criancas where id in (lia, bia, gil); if n <> 3 then raise exception 'FALHOU: controle não vê todas'; end if;
  select count(*) into n from public.registro where quem = prof_a and tabela = 'convites'; if n <> 3 then raise exception 'FALHOU: registro incompleto (%)', n; end if; ok := ok + 1;
  select (select count(*) from public.relatorios) + (select count(*) from public.progresso) + (select count(*) from public.observacoes) into n;
  if n <> 0 then raise exception 'FALHOU: controle lê desempenho'; end if; ok := ok + 1;
  begin delete from public.registro; raise exception 'FALHOU: apagou o registro'; exception when insufficient_privilege then ok := ok + 1; end;

  -- FAMÍLIA: pai vê a Lia, só a observação compartilhada; mãe não vê nada da Lia; aparelho vê as tarefas da turma.
  perform set_config(k, json_build_object('sub', pai)::text, true);
  select (select count(*) from public.criancas) * 1000 + (select count(*) from public.relatorios) * 100 + (select count(*) from public.observacoes) * 10 + (select count(*) from public.tarefas) into n;
  if n <> 1112 then raise exception 'FALHOU: pai (%)', n; end if; ok := ok + 1;
  perform set_config(k, json_build_object('sub', mae)::text, true);
  select (select count(*) from public.relatorios) + (select count(*) from public.progresso) + (select count(*) from public.observacoes) + (select count(*) from public.consentimentos)
    + (select count(*) from public.criancas where id <> bia) + (select count(*) from public.aparelhos) + (select count(*) from public.tarefas) into n;
  if n <> 0 then raise exception 'FALHOU: mãe vê % linhas da outra família', n; end if; ok := ok + 1;
  perform set_config(k, json_build_object('sub', tab, 'is_anonymous', true)::text, true);
  select (select count(*) from public.tarefas) * 100 + (select count(*) from public.calendario) * 10 + (select count(*) from public.observacoes) into n;
  if n <> 210 then raise exception 'FALHOU: aparelho (%)', n; end if; ok := ok + 1;

  -- DOIS PAPÉIS: professora da turma B que também é responsável pela Lia vê as duas, sem ver observação privada da Lia.
  perform set_config(k, json_build_object('sub', prof_b)::text, true);
  perform public.usar_convite(cod_prof);
  select (select count(*) from public.criancas) * 10 + (select count(*) from public.observacoes) into n; if n <> 21 then raise exception 'FALHOU: dois papéis (%)', n; end if; ok := ok + 1;

  -- CANCELAR o consentimento para a gravação e não volta atrás.
  perform set_config(k, json_build_object('sub', pai)::text, true);
  update public.consentimentos set cancelado_em = now() where crianca_id = lia;
  update public.consentimentos set cancelado_em = null where crianca_id = lia; get diagnostics n = row_count; if n <> 0 then raise exception 'FALHOU: descancelou'; end if; ok := ok + 1;
  perform set_config(k, json_build_object('sub', tab, 'is_anonymous', true)::text, true);
  begin update public.progresso set dados = '{"x":1}' where crianca_id = lia; raise exception 'FALHOU: gravou após cancelar';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- Aparelho desligado pelo professor não vê mais nada.
  perform set_config(k, json_build_object('sub', prof_a)::text, true);
  update public.aparelhos set desligado_em = now() where usuario_id = tab; get diagnostics n = row_count; if n <> 1 then raise exception 'FALHOU: professor não desligou o aparelho'; end if;
  perform set_config(k, json_build_object('sub', tab, 'is_anonymous', true)::text, true);
  select (select count(*) from public.criancas) + (select count(*) from public.relatorios) + (select count(*) from public.tarefas) into n; if n <> 0 then raise exception 'FALHOU: aparelho desligado vê % linhas', n; end if; ok := ok + 1;

  -- Acesso removido: o professor deixa de ver na hora.
  perform set_config(k, json_build_object('sub', dono)::text, true);
  delete from public.equipe where usuario_id = dupla_a;
  perform set_config(k, json_build_object('sub', dupla_a)::text, true);
  select (select count(*) from public.criancas) + (select count(*) from public.relatorios) + (select count(*) from public.observacoes) into n; if n <> 0 then raise exception 'FALHOU: ex-professor ainda vê'; end if; ok := ok + 1;

  -- Sem login: nenhuma tabela.
  perform set_config('role', 'anon', true);
  begin select count(*) into n from public.criancas; raise exception 'FALHOU: sem login lê a tabela'; exception when insufficient_privilege then ok := ok + 1; end;

  raise exception 'RESULTADO: % verificações OK', ok;
end $teste$;
