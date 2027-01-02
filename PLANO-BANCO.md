# Plano do banco de dados (Supabase)

Decidido pelo dono em 02/01/2027: **Supabase, plano gratuito, região de São Paulo** (`sa-east-1`). **Situação (02/01/2027): B1, B2, A1, A2 e A3 feitas** (banco com regras e papéis em `banco/`; o painel inteiro entra com e-mail e senha; `#turma` com cadastro e códigos). O app da criança ainda não usa o banco; relatórios, tarefas e calendário do painel continuam só no aparelho, até a B3.

## 1. Para que serve
- Progresso da criança em mais de um aparelho.
- Relatórios chegando ao professor sozinhos (sem link).
- Responsáveis acompanhando de casa.

## 2. Quem entra e como

| Quem | Como entra | O que pode |
|---|---|---|
| Professor | e-mail e senha | vê a própria turma (papéis na seção 10) |
| Responsável | e-mail, senha e **código de convite** | vê só a(s) própria(s) criança(s) |
| Criança (aparelho dela) | **código do aparelho**, digitado uma vez; sem e-mail | grava o próprio progresso; lê tarefas e calendário |

- A conta de professor é marcada à mão no painel do Supabase. Ninguém se torna professor pelo app.
- Códigos: gerados pelo professor, valem uma vez e vencem em poucos dias.
- Aparelho perdido: o professor desliga o acesso dele.
- **E-mails:** o envio padrão do Supabase só entrega para a equipe do projeto. Por isso o cadastro não pede confirmação por e-mail (o convite já faz a conferência), e senha esquecida é trocada com a ajuda do professor. Envio próprio de e-mail fica para depois.

## 3. O que será guardado

| Tabela | Conteúdo |
|---|---|
| `perfis` | quem é professor e quem é responsável |
| `criancas` | primeiro nome, um apelido do professor para homônimos, bichinho |
| `vinculos` | qual responsável é de qual criança |
| `aparelhos` | aparelhos ligados a cada criança |
| `convites` | códigos de responsável e de aparelho |
| `consentimentos` | versão do termo, quem aceitou, quando, se cancelou |
| `relatorios` | o mesmo resumo que hoje vai por link (um por dia) |
| `progresso` | o progresso completo, para trocar de aparelho |
| `tarefas`, `calendario`, `ajustes_questoes` | o que o professor envia às crianças |
| `observacoes` | diário do professor, com a marca "compartilhar" |

Não guardar: sobrenome, escola, data de nascimento, foto, endereço.

## 4. Regras de acesso (no próprio banco, "RLS")
Valem as da seção 10 (papéis), aplicadas em `banco/04-papeis-e-turmas.sql`.
- **Sem consentimento ativo, o banco recusa gravar** relatório, progresso e observação daquela criança.
- Com dois responsáveis, o aceite de um deles basta e o cancelamento de um não derruba o do outro (conferir na revisão jurídica).
- O progresso completo só a família lê; a escola vê o relatório.
- No app vai só a chave pública do projeto. A chave secreta nunca entra no repositório.

## 5. Funcionamento sem internet
O app continua como hoje: tudo funciona no aparelho e é enviado quando houver conexão. Banco pausado ou fora do ar não atrapalha o estudo. Sem conta, o app também continua funcionando, só no aparelho.

## 6. Etapas (cada uma só com autorização do dono)

| # | Entrega | Pronta quando |
|---|---|---|
| B1 | Projeto em São Paulo, tabelas e regras | teste automático prova que um responsável não vê o filho de outro |
| B2 | Login do professor no painel, cadastro de crianças e códigos | o professor cadastra e gera códigos |
| B3 | Aparelho da criança e relatórios automáticos, com trava do consentimento | o relatório chega sem link |
| B4 | Diário e observações (antiga etapa 12) | observação privada não aparece para o responsável |
| B5 | Visão dos pais (antiga etapa 13) | o responsável vê só os seus |
| B6 | Progresso em vários aparelhos | dois aparelhos se juntam sem perder nada |
| B7 | Cópia de segurança, apagar dados de uma criança, consulta diária contra a pausa | o professor baixa a cópia e apaga um cadastro de teste |

Os testes usam só crianças inventadas. Dados reais entram depois de B3 pronta **e** do termo revisado.

## 7. Consentimento (LGPD)
O termo precisa dizer: quem é o responsável pelos dados e como falar com essa pessoa; o que é guardado; para quê; onde (Supabase, São Paulo); quem vê; por quanto tempo; e como consultar, corrigir, apagar ou cancelar. Assinado pela família e também aceito no app. **Precisa de revisão jurídica.** Depois de ligar o banco, atualizar a regra "nada vai para servidor" no `CLAUDE.md`.

## 8. Limites do plano gratuito
- Pausa após uma semana de pouco uso; volta pelo botão **Resume project** (até 1 ano).
- Sem cópia de segurança para baixar: a cópia da etapa B7 é a nossa.

## 9. Decisões que faltam (dono)
1. **Quem responde pelos dados:** o professor, como pessoa, ou a escola?
2. **Por quanto tempo guardar:** sugestão, apagar até 3 meses depois do fim do ano letivo.
3. **Meninos também?** Se sim, ajustar os textos no feminino.

## 10. Acessos por papel (aprovado pelo dono em 02/01/2027; vem antes da B3)
**Situação: A1, A2 e A3 feitas** (A3 no painel: `#controle`, `#equipe`, `#registro`). A senha é pedida de novo só em ação séria (apagar cadastro). Decidido: Semed sem nomes; coordenação escolar com nomes; professor gera códigos da própria turma; **começa com uma escola**. O dono pensa em transformar o projeto em **produto**: por isso existe o nível **rede** (cliente: uma Semed ou rede particular), e uma rede nunca vê a outra.
**Pedido do dono:** turmas com 1 ou 2 professores; e-mail e senha no lugar do PIN; só o dono adiciona e remove; painéis dos pais, professores, coordenação escolar (uma ou mais escolas), Semed e controle geral (dono, que não é professor do 5º ano).

**Proposta:** um só endereço de painel para a equipe; o login decide o que abre. Estrutura: rede → escola → turma → criança, e cada pessoa da equipe ligada ao que pode ver.

| Papel | Alcance | Vê | Faz |
|---|---|---|---|
| Controle (dono) | tudo | cadastros e acessos; desempenho não aparece na tela | cria e remove escolas, turmas, equipe e crianças |
| Semed | todas as escolas | só números por escola, turma e habilidade, sem nomes; grupo com menos de 5 crianças fica oculto | consulta |
| Coordenação escolar | uma ou mais escolas | turmas e crianças dessas escolas; observação só se compartilhada | consulta |
| Professor | suas turmas | crianças da turma | tarefas, observações, códigos da própria turma |
| Responsável | seus filhos | relatório e observações compartilhadas | consentimento |

- **Senha de novo** só em ação séria (apagar, remover acesso, baixar dados). **Segunda etapa no login** (aplicativo autenticador) para controle e Semed.
- **Registro de acessos**: quem criou, removeu, apagou ou baixou.
- Criar conta pelo painel exige uma função no servidor do Supabase (a chave secreta nunca vai ao navegador).
- **Espaço** (estimativa): relatório cheio tem ~7 KB; um por dia letivo dá ~1,3 MB por criança ao ano. Guardar os diários de 30 dias e depois só um por semana.
- **Ordem:** A1 escolas, turmas, papéis e prova de isolamento → A2 login no lugar do PIN → A3 painel de controle → A3b segunda etapa no login do controle → B3 → B4 → B5 → A4 coordenação escolar → A5 Semed.
