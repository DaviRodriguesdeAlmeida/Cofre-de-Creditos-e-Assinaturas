# Cofre de Créditos & Assinaturas (Backend API)

API backend em Node.js/Express para gerenciar planos, saldos de créditos e cobranças. Inclui criação de pedidos, webhooks de pagamento idempotentes, consumo de créditos em extrato append-only (sem saldo negativo) e trilha de auditoria em PostgreSQL. Feita para evoluir em camadas com validação na borda, auth e deploy em VPS.

## Fronteira e fluxo

```text
Cliente / Script ──(HTTPS/TLS)──> Nginx (proxy reverso) ──(HTTP local)──> Express (PM2)
                                                                              ├── middlewares globais (json, cors, logger)
                                                                              ├── Router (auth, validate, rotas)
                                                                              ├── Controller ──> Service (regras + idempotência)
                                                                              ├── Repository / SQL (PostgreSQL + transações)
                                                                              ├── 404 fallback
                                                                              └── errorHandler (err, req, res, next)
Gateway / Simulador ──(POST /webhooks/pagamento + assinatura)─────────────────┘
```

* O estado real fica no PostgreSQL/Supabase (nunca em variáveis soltas no Router).
* A API não aprova pagamentos: cria cobranças, recebe avisos via webhook (com validação de assinatura e `UNIQUE` em `event_id`) e atualiza planos/créditos.
* Em produção, o Nginx encerra TLS e repassa para o processo Node/PM2 na `PORT` configurada via ambiente[cite: 1, 5, 7, 8, 10].

## Estrutura de pastas

```text
src/
├── server.js                  # sobe o app, middlewares globais, routers, 404 e errorHandler
├── config/
│   └── env.js                   # leitura e validação de variáveis de ambiente no startup
├── middlewares/
│   ├── auth.js                  # autenticação Bearer e validação de assinatura de webhook
│   ├── validate.js              # validação de params/body/query (ex.: isNum, schemas)
│   └── errorHandler.js          # handler global (err, req, res, next) + AppError
├── routes/
│   ├── pedidos.routes.js        # verbo, caminho e pipeline da rota (fixas antes de :id)
│   └── webhooks.routes.js
├── controllers/
│   └── pedidos.controller.js    # traduz req/res e chama o service
├── services/
│   └── pedidos.service.js       # casos de uso, transições de estado e idempotência
└── repositories/
    └── pedidos.repo.js          # queries SQL, transações e extrato append-only
```[cite: 1, 2, 8]

## Variáveis de ambiente

Copie `.env.example` para `.env` (mantido fora do Git via `.gitignore`)[cite: 8]:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=postgres://usuario:senha_exemplo@localhost:5432/cofre_creditos
WEBHOOK_SECRET=cole_aqui_em_producao
```[cite: 5, 8]

## Como rodar localmente

```bash
npm install
npm run dev
```

* `npm start`: sobe o servidor em produção (`node src/server.js`).
* `GET /health`: checagem leve de disponibilidade para Nginx, PM2 ou monitor[cite: 5].

## Evolução por etapas (roadmap)

1. **API & borda:** `PORT`, `/health`, `cors`, `logger`, `express.json()`, ordem de rotas, `404` e `errorHandler`.
2. **Config & higiene:** `.env`, `.env.example`, `.gitignore` e validação no startup.
3. **Banco & transações:** `usuarios`, `pedidos`, `ledger_creditos` (append-only) e `webhook_events` com `UNIQUE`.
4. **Webhooks & deploy:** assinatura, idempotência em reenvios e publicação em VPS Linux com PM2, Nginx, DNS e HTTPS.
5. **Automações / IA (opcional):** integrações externas (ex.: `n8n` ou LLM) com *timeout*, *retry* e fallback[cite: 1, 5, 7, 8, 9, 10].

## Fora do escopo inicial

* Frontend, painel admin ou autenticação social.
* Camadas extras sem dor real (ex.: DAO separado do Repository ou ORM pesado antes da necessidade)[cite: 1, 2].
