# nassauTickets

## Descrição
Sistema de controle de atendimento (emissão, fila, chamada e atendimento de senhas) para um Laboratório de Análises Clínicas. O cliente retira a senha em um totem, acompanha a chamada em um painel e é atendido em um guichê por um atendente.

## Objetivo
Aplicar Git, GitHub, documentação e React no desenvolvimento em equipe de um sistema de filas com regras de priorização, seguindo os conceitos estudados na disciplina.

## Tecnologias
- **Frontend:** React 19, Vite e React Router.
- **Backend:** Node.js 22 com Express.
- **Banco de dados:** MySQL 8.0.
- **Segurança:** JWT, bcrypt, helmet e limite de tentativas de login.

**Por que Node.js/Express no backend:** usa a mesma linguagem (JavaScript) do frontend, o que facilita a manutenção por uma equipe de seis pessoas, é uma das opções previstas na infraestrutura do laboratório e tem driver oficial para MySQL.

## Arquitetura
```
Totem (React) ────┐
Painel (React) ───┼──► API REST (Express) ──► MySQL 8.0
Atendente (React) ┘
```
O totem emite senhas, o backend grava no banco e decide a fila pela regra de prioridade. O painel e a tela do atendente consultam a API periodicamente (polling).

## Estrutura do repositório
```
nassauTickets/
├── backend/     API (src/, database/schema.sql, scripts/)
├── docs/        branding, mer, mockups, models/uml, requirements
├── frontend/    aplicação React
├── .gitignore
├── LICENSE
└── README.md
```

## Branches
- `main`: versão integrada e estável do projeto.
- `dev`: branch de desenvolvimento. Todo código é enviado primeiro aqui e depois integrado à `main` por merge.

## Instalação e execução

**Pré-requisitos:** Git, Node.js 22 ou superior e MySQL 8.0 rodando na máquina.

```bash
git clone https://github.com/VictorT-T/nassauTickets.git
cd nassauTickets
git checkout dev
```

### 1. Backend
```bash
cd backend
cp .env.example .env        # ajuste os valores (veja "Configuração")
npm install
mysql -u root -p < database/schema.sql     # sem -p se o root não tiver senha
npm run seed -- "Nome do Gestor" gestor SuaSenhaAqui GESTOR
npm run dev
```
A API sobe em `http://localhost:3000`. Teste em `http://localhost:3000/api/saude`.

### 2. Frontend (em outro terminal)
```bash
cd frontend
npm install
npm run dev
```
Acesse `http://localhost:5173`.

### 3. Testes automáticos
```bash
cd backend
npm test
```

## Configuração
Arquivo `backend/.env` (copiado de `.env.example`; nunca é enviado ao GitHub):

| Variável | Descrição |
|---|---|
| `PORT` | Porta da API (padrão 3000). |
| `DB_HOST`, `DB_PORT` | Endereço do MySQL (padrão localhost:3306). |
| `DB_USER`, `DB_PASSWORD` | Usuário e senha do MySQL. |
| `DB_NAME` | Nome do banco (`nassautickets`). |
| `JWT_SECRET` | Texto longo e aleatório usado para assinar o login. |
| `CORS_ORIGIN` | Endereço do frontend autorizado (`http://localhost:5173`). |
| `IGNORAR_EXPEDIENTE` | `true` ignora o horário 07h-17h (testes); use `false` em produção. |

O frontend usa `VITE_API_URL` (em `frontend/.env`) apenas se a API não estiver em `http://localhost:3000/api`.

## Telas e perfis
| Rota | Acesso | Função |
|---|---|---|
| `/totem` | Público (cliente anônimo) | Emitir senha SP, SG ou SE |
| `/painel` | Público | 5 últimas chamadas, com áudio |
| `/login` | Público | Login do atendente e do gestor |
| `/atendente` | Atendente e gestor | Chamar, iniciar e finalizar atendimento |
| `/relatorios` | Gestor | Relatórios diário e mensal e auditoria |

## Regras de negócio
- Prioridade de chamada: `[SP] -> [SE|SG] -> [SP] -> [SE|SG]`.
- Numeração da senha: `YYMMDD-PPSQ`, com sequência reiniciada a cada dia.
- Estados: EMITIDA, AGUARDANDO, CHAMADA, CHAMADA_NOVAMENTE, EM_ATENDIMENTO, ATENDIDA e NÃO_COMPARECEU.
- Concorrência: a escolha da próxima senha é protegida por transação com trava de linha no banco.
- Expediente das 07h às 17h; ao final, senhas que sobram na fila são descartadas.

## Membros

| Nome | Matrícula | Papel |
|---|---|---|
| Victor Hugo Araujo de Melo | 1912395 | Scrum Master |
| Fabio Alexandre da Silva Junior | 1893189 | Desenvolvedor |
| Maria Eduarda da Silva Santos | 1929385 | Testador |
| Vinícios Gabriel de Moura Barbosa | 1694691 | Testador |
| Pedro Andrade Cintra de Freitas | 1891418 | Desenvolvedor |
| Felipe Rodrigues da Silva | 1906859 | Documentador |

## Licença
Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).

## Demonstração
Vídeo de funcionamento do sistema: [video-funcionamento.mov](video-funcionamento.mov)
