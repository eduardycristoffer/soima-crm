# SOIMA CRM - Sistema de Gestão Comercial

Sistema completo de CRM e orçamentos desenvolvido para a SOIMA BRASIL, incluindo gestão de leads, pipeline de vendas, catálogo de produtos e geração automática de propostas em PDF.

## 🚀 Características Principais

- **Pipeline de Vendas**: Kanban visual para gestão de leads com múltiplas etapas configuráveis
- **CRM Completo**: Gestão de clientes com suporte internacional (multi-moeda, documentos fiscais)
- **Orçamentos Inteligentes**: Sistema de criação de propostas com controle de descontos e margens
- **Geração de PDF**: Propostas profissionais geradas automaticamente e não editáveis
- **Controle de Acesso**: RBAC com perfis Admin e Operador
- **Auditoria Completa**: Log de todas as ações críticas do sistema
- **Design Apple-like**: Interface limpa, minimalista e responsiva

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **UI**: TailwindCSS + shadcn/ui
- **Backend**: Next.js API Routes
- **Banco de Dados**: PostgreSQL + Prisma ORM
- **Autenticação**: NextAuth.js
- **PDF**: pdf-lib / Puppeteer
- **Containerização**: Docker + Docker Compose

## 📋 Pré-requisitos

- Node.js 20+
- Docker e Docker Compose (para ambiente containerizado)
- PostgreSQL 15+ (se rodar localmente sem Docker)

## 🚀 Instalação e Execução

### Opção 1: Com Docker (Recomendado)

1. Clone o repositório:
```bash
cd soima-crm
```

2. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

3. Inicie os containers:
```bash
docker-compose up -d
```

4. Execute as migrations e seed:
```bash
docker-compose exec app npx prisma migrate dev
docker-compose exec app npx prisma db seed
```

5. Acesse: [http://localhost:3000](http://localhost:3000)

### Opção 2: Desenvolvimento Local

1. Instale as dependências:
```bash
npm install
```

2. Configure o PostgreSQL e crie o arquivo `.env`:
```env
DATABASE_URL="postgresql://soima:soima123@localhost:5432/soima_crm?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
NODE_ENV="development"
```

3. Execute as migrations e seed:
```bash
npx prisma migrate dev
npx prisma db seed
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

5. Acesse: [http://localhost:3000](http://localhost:3000)

## 🔐 Credenciais de Acesso

Após executar o seed, você pode acessar com:

**Administrador:**
- Email: `admin@soimabrasil.com.br`
- Senha: `soima123`

**Operador:**
- Email: `jose.luiz@soimabrasil.com.br`
- Senha: `soima123`

## 📂 Estrutura do Projeto

```
soima-crm/
├── prisma/
│   ├── schema.prisma      # Schema do banco de dados
│   └── seed.ts            # Dados iniciais (gruas, torres, acessórios)
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── api/          # API Routes
│   │   ├── dashboard/    # Páginas do dashboard
│   │   ├── clientes/     # Módulo de clientes
│   │   ├── orcamentos/   # Módulo de orçamentos
│   │   ├── pipeline/     # Módulo de pipeline/leads
│   │   └── login/        # Página de login
│   ├── components/        # Componentes React
│   │   ├── ui/           # Componentes shadcn/ui
│   │   ├── layout/       # Layout (sidebar, header)
│   │   ├── clients/      # Componentes de clientes
│   │   ├── quotes/       # Componentes de orçamentos
│   │   └── pipeline/     # Componentes de pipeline
│   ├── lib/              # Utilitários
│   │   ├── prisma.ts     # Cliente Prisma
│   │   ├── auth.ts       # Configuração NextAuth
│   │   ├── rbac.ts       # Controle de permissões
│   │   └── utils.ts      # Funções auxiliares
│   └── types/            # TypeScript types
├── storage/
│   └── pdfs/             # PDFs gerados
├── docker-compose.yml    # Configuração Docker
├── Dockerfile            # Imagem da aplicação
└── package.json
```

## 🎨 Design e UX

O sistema segue os princípios de design da Apple:

- **Minimalista**: Interface limpa com bastante espaço em branco
- **Paleta de Cores**: Azul (#3B82F6) + Branco + Preto
- **Tipografia**: Inter (família sans-serif moderna)
- **Responsividade**: Mobile-first, totalmente adaptável
- **Feedback Visual**: Loading states, toasts, validações claras

## 👥 Perfis e Permissões

### ADMIN
- Gerenciar usuários (criar, pausar, deletar)
- CRUD completo de produtos (gruas, torres, acessórios)
- Configurar limites de desconto e regras globais
- Editar templates de proposta
- Visualizar todos os orçamentos e leads
- Acessar relatórios e auditoria
- Configurar etapas do pipeline

### OPERADOR
- Criar e editar clientes (não pode deletar)
- Criar e gerenciar seus próprios leads
- Criar orçamentos dentro dos limites de desconto
- Gerar PDFs de propostas
- Visualizar apenas seus leads e orçamentos
- Movimentar leads no pipeline

## 📊 Módulos do Sistema

### 1. Clientes
- Cadastro completo com suporte internacional
- Campos para documentos fiscais (CNPJ, CPF, Tax ID, VAT, EIN)
- Histórico de orçamentos e leads

### 2. Catálogo de Produtos
Produtos seed iniciais:
- **7 modelos de Gruas** (SGT 3610 TL até SGT 7020 TL)
- **6 configurações** de gruas com cabine/controles
- **60+ itens** de torres, tramos, chassis e translação
- **30+ acessórios** (sinalizadores, anemômetros, sistemas hidráulicos, etc.)

### 3. Pipeline de Leads
- Kanban visual com 7 etapas padrão:
  1. Novo Lead
  2. Contato Feito
  3. Qualificação
  4. Proposta Enviada
  5. Negociação
  6. Fechado
  7. Perdido
- Drag & drop entre etapas
- Entrada de leads via formulário, WhatsApp ou manual
- Conversão de lead → cliente → orçamento
- Histórico completo de movimentações

### 4. Orçamentos/Propostas
- Seleção de grua e especificações técnicas
- Montagem de itens com controle de desconto
- Suporte multi-moeda (BRL, USD, EUR)
- Câmbio travado na proposta
- Incoterms para exportação
- Geração de PDF profissional
- Travamento após finalização

### 5. Geração de PDF
- Template profissional baseado no modelo SOIMA
- Dados completos do cliente e equipamento
- Condições comerciais e garantia
- NCM/HS Code
- Dados bancários
- Não editável após geração

### 6. Auditoria
- Log de todas as ações críticas:
  - Login/Logout
  - Criação/edição/exclusão de registros
  - Finalização de orçamentos
  - Movimentação de leads
- Rastreamento completo com before/after

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Inicia servidor de desenvolvimento

# Build
npm run build           # Build de produção
npm start               # Inicia servidor de produção

# Banco de Dados
npm run db:generate     # Gera Prisma Client
npm run db:push         # Push schema para DB
npm run db:migrate      # Cria migration
npm run db:seed         # Popula banco com dados iniciais
npm run db:studio       # Abre Prisma Studio

# Lint
npm run lint            # Verifica código
```

## 🚀 Deploy em Produção

### Preparação

1. Configure variáveis de ambiente de produção
2. Altere `NEXTAUTH_SECRET` para uma chave segura
3. Configure domínio em `NEXTAUTH_URL`

### Docker Production

```bash
docker-compose -f docker-compose.yml up -d --build
```

### Vercel/Railway/Render

1. Configure PostgreSQL externo
2. Configure variáveis de ambiente
3. Execute migrations:
   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```

## 📝 Próximas Melhorias

- [ ] Integração WhatsApp Business API
- [ ] Relatórios avançados com gráficos
- [ ] Exportação de dados (Excel, CSV)
- [ ] Multi-tenant (vários distribuidores)
- [ ] Assinatura digital de propostas
- [ ] Notificações por email
- [ ] Workflow de aprovação de descontos
- [ ] Upload de arquivos (fotos de equipamentos)

## 🤝 Suporte

Para dúvidas ou suporte:
- Email: geral@soimabrasil.com.br
- Tel: (62) 3314 2227
- Site: www.soimabrasil.com.br

## 📄 Licença

© 2026 SOIMA BRASIL - Todos os direitos reservados.

---

**Desenvolvido com ❤️ para a SOIMA BRASIL**
