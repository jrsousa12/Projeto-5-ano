-- Bora Estudar! · tabelas (PLANO-BANCO.md §3). Só primeiro nome; apagar a criança apaga tudo dela.
create table public.perfis (
  id uuid primary key references auth.users on delete cascade,
  papel text not null check (papel in ('professor', 'responsavel')),
  criado_em timestamptz not null default now()
);
create table public.criancas (
  id uuid primary key default gen_random_uuid(),
  primeiro_nome text not null check (char_length(primeiro_nome) between 1 and 30),
  apelido text check (char_length(apelido) <= 30), -- do professor, para nomes iguais
  criada_em timestamptz not null default now()
);
create table public.vinculos (
  responsavel_id uuid not null references public.perfis on delete cascade,
  crianca_id uuid not null references public.criancas on delete cascade,
  primary key (responsavel_id, crianca_id)
);
create table public.aparelhos (
  usuario_id uuid primary key references auth.users on delete cascade, -- conta sem e-mail do aparelho
  crianca_id uuid not null references public.criancas on delete cascade,
  criado_em timestamptz not null default now(),
  desligado_em timestamptz
);
create table public.convites (
  id uuid primary key default gen_random_uuid(),
  codigo_hash text not null unique, -- o código em si nunca é guardado
  crianca_id uuid not null references public.criancas on delete cascade,
  tipo text not null check (tipo in ('responsavel', 'aparelho')),
  expira_em timestamptz not null,
  usado_em timestamptz
);
create table public.consentimentos (
  id uuid primary key default gen_random_uuid(),
  crianca_id uuid not null references public.criancas on delete cascade,
  responsavel_id uuid not null references public.perfis on delete cascade,
  versao text not null check (char_length(versao) between 1 and 20),
  aceito_em timestamptz not null default now(),
  cancelado_em timestamptz
);
create table public.relatorios (
  crianca_id uuid not null references public.criancas on delete cascade,
  dia date not null,
  dados jsonb not null check (pg_column_size(dados) < 200000),
  enviado_em timestamptz not null default now(),
  primary key (crianca_id, dia)
);
create table public.progresso (
  crianca_id uuid primary key references public.criancas on delete cascade,
  dados jsonb not null check (pg_column_size(dados) < 500000),
  atualizado_em timestamptz not null default now()
);
create table public.tarefas (
  id text primary key,
  crianca_id uuid references public.criancas on delete cascade, -- vazio = para todas
  dados jsonb not null,
  criada_em timestamptz not null default now()
);
create table public.calendario (
  id text primary key,
  dados jsonb not null,
  atualizado_em timestamptz not null default now()
);
create table public.ajustes_questoes (
  id text primary key,
  dados jsonb not null,
  atualizado_em timestamptz not null default now()
);
create table public.observacoes (
  id uuid primary key default gen_random_uuid(),
  crianca_id uuid not null references public.criancas on delete cascade,
  dia date not null default current_date,
  texto text not null check (char_length(texto) between 1 and 2000),
  habilidade text check (char_length(habilidade) <= 20),
  compartilhada boolean not null default false
);
create index on public.vinculos (crianca_id);
create index on public.aparelhos (crianca_id);
create index on public.convites (crianca_id);
create index on public.consentimentos (crianca_id);
create index on public.consentimentos (responsavel_id);
create index on public.tarefas (crianca_id);
create index on public.observacoes (crianca_id);
