# Somos Retífica · Plataforma Verticalizada

Protótipo navegável que fundiu **execução da retífica**, **controle do ativo (motor)** e **fintech** (crédito, carteira, pagamentos, garantia fiduciária) em uma única plataforma.

> Nesta sessão: **modelagem de dados completa + protótipo de telas com dados mockados**. Sem backend.

---

## Stack escolhida

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** com tokens custom (paleta industrial-fintech)
- **lucide-react** para ícones
- **Prisma schema** (`prisma/schema.prisma`) — modelo de dados pronto para subir em PostgreSQL quando o backend for implementado

Por que Next.js: serve igualmente bem o protótipo de UI hoje e o app real amanhã (server actions, API routes, RSC), sem migração.

---

## Como rodar o protótipo

```bash
npm install
npm run dev
# abre http://localhost:3000
```

Build de produção (verificação):

```bash
npm run build
```

Type-check isolado:

```bash
npm run typecheck
```

Validação do schema Prisma:

```bash
npm run prisma:validate
```

> Observação do ambiente atual: esta máquina não tem `node`/`npm` no PATH, então os comandos acima não puderam ser executados localmente durante a geração. O projeto já inclui `package.json`, `tsconfig`, `tailwind`, `next.config.mjs`, `.env.example` e scripts necessários para validação assim que Node.js 20+ estiver instalado.

---

## Estrutura

```
.
├── app/
│   ├── page.tsx                  # Dashboard (visão geral)
│   ├── oficina/page.tsx          # Pipeline (Kanban 10 estações)
│   ├── os/[id]/page.tsx          # Detalhe da OS + motor + contrato + garantia
│   ├── credito/page.tsx          # Contratos + simulador
│   ├── carteira/page.tsx         # Carteira digital + extrato
│   ├── pagamentos/page.tsx       # Esteira Pix/boleto/cartão + split
│   ├── garantias/page.tsx        # Inventário de alienações fiduciárias
│   ├── clientes/page.tsx         # Clientes 360°
│   ├── layout.tsx · globals.css
│
├── components/
│   ├── sidebar.tsx · topbar.tsx
│   └── status-pills.tsx          # pills de status reutilizáveis
│
├── lib/
│   ├── types.ts                  # tipos TS espelho do schema
│   └── mock-data.ts              # 6 clientes, 10 motores, 10 OS, 5 contratos…
│
├── prisma/
│   └── schema.prisma             # MODELO DE DADOS COMPLETO (28 entidades)
│
└── docs/
    ├── MODELO-DADOS.md           # explicação das entidades e relações
    └── FLUXOS.md                 # fluxos de negócio (entrada→entrega→quitação)
```

---

## Telas implementadas

| Rota              | Tela                     | Função                                                                                |
| ----------------- | ------------------------ | -------------------------------------------------------------------------------------- |
| `/`               | Dashboard                | KPIs de operação + caixa, OS em fluxo, garantias, pagamentos do dia                    |
| `/oficina`        | Pipeline                 | Kanban com 10 estações (incluindo remoção e instalação no local)                       |
| `/os/[id]`        | OS / Motor               | Timeline das etapas, ficha do motor, contrato vinculado, garantia, ações (ex.: liberar) |
| `/credito`        | Crédito                  | Lista de contratos, simulador de parcelamento, detalhe de parcelas                     |
| `/carteira`       | Carteira digital         | Saldo da casa, extrato, contas espelho de cliente/fornecedor/escrow                    |
| `/pagamentos`     | Pagamentos & split       | Esteira Pix/boleto/cartão com regras de split                                          |
| `/garantias`      | Garantias fiduciárias    | Inventário, fluxo de liberação automática                                              |
| `/clientes`       | Clientes 360°            | Score, limite, exposição, ativos, OS, contratos, carteira em uma linha                 |

---

## O que vem depois (próximas fases sugeridas)

1. **Backend**
   - Subir Postgres, rodar `prisma migrate` com o schema fornecido
   - API com Next.js Server Actions ou NestJS dedicado
   - Auth (NextAuth) + RBAC por departamento
2. **Integrações externas**
   - PSP (ex.: Asaas, Iugu, Stark Bank) para Pix/boleto/cartão real
   - Bureau de crédito (Serasa Experian, Boa Vista) para `riskScore`
   - Cartório eletrônico para registro da alienação fiduciária
   - NF-e (operação principal) e NF-Serviço
3. **Mobile / chão de fábrica**
   - App leve para mecânicos: avançar etapa, anexar foto, lançar horas
   - Leitura de QR code do `assetCode` para chain-of-custody
4. **BI**
   - Painel para diretoria: produtividade por mecânico, margem por OS, inadimplência por segmento

---

## Documentos correlatos

- [`docs/MODELO-DADOS.md`](./docs/MODELO-DADOS.md) — explicação das 28 entidades
- [`docs/FLUXOS.md`](./docs/FLUXOS.md) — fluxos de negócio ponta a ponta
- [`docs/DEPLOY-LANCAMENTO.md`](./docs/DEPLOY-LANCAMENTO.md) — deploy, Supabase, Google Auth, testes finais e validação com usuários reais
- [`docs/PUBLICAR-PWA-DOMINIO.md`](./docs/PUBLICAR-PWA-DOMINIO.md) — publicar em `jrbank.com.br` e instruções para instalar no celular
- [`prisma/schema.prisma`](./prisma/schema.prisma) — fonte da verdade do modelo


