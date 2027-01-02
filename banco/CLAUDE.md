# banco/ — regras locais (Supabase)

- Projeto `bora-estudar` (ref `oeehqnorjbmgftmrsfqz`), plano gratuito, São Paulo. Plano e etapas: `PLANO-BANCO.md`.
- `01` → `02` → `03` → `04-papeis-e-turmas.sql`: **já aplicados** (o `04` troca as regras do `02`). Mudança nova = arquivo novo (`05-…`) + migração; nunca reescrever os aplicados.
- **Antes de aplicar**: `node ferramentas/banco-prova.js` monta um Postgres temporário com os arquivos, roda `testes/isolamento.sql` (53 verificações em 02/01/2027) e abre furos de propósito. Roda no `preparar`; sem Postgres na máquina, pula. **Depois de aplicar**: rodar `testes/isolamento.sql` no banco real (sucesso aparece como erro "RESULTADO: N verificações OK"; nada fica gravado). Regra nova = verificação nova.
- Avisos esperados do analisador: `criar_convite` e `usar_convite` são `security definer` chamáveis por quem está logado (conferem quem pede).
- **Nunca** no repositório: chave secreta (`service_role`), senhas, e-mails ou dados de alunos. Testes só com nomes inventados.
- **Papéis**: `perfis.papel = 'controle'` (dono, marcado à mão) ou `'pessoa'`. Professor, coordenação escolar e rede são linhas da `equipe`; responsável é linha de `vinculos`. A mesma pessoa pode ter vários.
