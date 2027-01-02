# banco/ — regras locais (Supabase)

- Projeto `bora-estudar` (ref `oeehqnorjbmgftmrsfqz`), plano gratuito, São Paulo. Plano e etapas: `PLANO-BANCO.md`.
- `01-tabelas.sql` → `02-acessos.sql` (RLS) → `03-convites.sql`: **já aplicados**. Mudança nova = arquivo novo (`04-…`) + migração; nunca reescrever os aplicados.
- **Depois de qualquer mudança**: rodar `testes/isolamento.sql` inteiro no banco. Sucesso aparece como erro "RESULTADO: N verificações OK" (28 em 02/01/2027); nada fica gravado. Regra nova = verificação nova. Não roda no `preparar` nem no GitHub (precisa do banco).
- Avisos esperados do analisador: `criar_convite` e `usar_convite` são `security definer` chamáveis por quem está logado (conferem quem pede).
- **Nunca** no repositório: chave secreta (`service_role`), senhas, e-mails ou dados de alunos. Testes só com nomes inventados.
- Professor é marcado à mão: `insert into public.perfis (id, papel) values ('<id do usuário>', 'professor');`
