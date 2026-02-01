# 📋 Instruções para Continuar o Desenvolvimento

Este documento contém instruções para os próximos passos do desenvolvimento do sistema SOIMA CRM.

## ✅ Módulos Já Implementados

- ✅ Estrutura base Next.js + TypeScript
- ✅ Schema Prisma completo
- ✅ Autenticação NextAuth com RBAC
- ✅ Seeds com dados dos PDFs
- ✅ Componentes UI shadcn/ui (design Apple-like)
- ✅ Módulo de Clientes (CRUD completo)
- ✅ Módulo de Produtos (CRUD Admin)
- ✅ Módulo de Pipeline/Leads (Kanban funcional)
- ✅ Dashboard Admin e Operador
- ✅ Sistema de Auditoria
- ✅ Docker setup
- ✅ Documentação completa

## 🚧 Módulos a Completar

### 1. Módulo de Orçamentos (CRÍTICO)

**Arquivos a criar:**

`src/app/orcamentos/novo/page.tsx` - Página de criação de orçamento
```typescript
// Fluxo:
// 1. Seleção/criação de cliente
// 2. Seleção de modelo de grua
// 3. Especificações técnicas (lança, torre, cargas)
// 4. Seleção de itens (torres, tramos, acessórios)
// 5. Aplicação de descontos (validar limites)
// 6. Condições comerciais
// 7. Se internacional: moeda, câmbio, incoterm
// 8. Salvar rascunho ou finalizar
```

`src/components/quotes/quote-form.tsx` - Formulário principal
`src/components/quotes/quote-items-selector.tsx` - Seletor de produtos
`src/components/quotes/discount-validator.tsx` - Validação de descontos
`src/app/api/quotes/route.ts` - CRUD de orçamentos
`src/app/api/quotes/[id]/route.ts` - GET/PUT/DELETE individual
`src/app/api/quotes/[id]/finalize/route.ts` - Finalizar e gerar PDF

**Validações importantes:**
- Desconto não pode exceder limite configurado
- Se internacional e desconto > X, exigir aprovação
- Ao finalizar, travar edição (status = FINALIZED)

### 2. Geração de PDF (CRÍTICO)

**Arquivos a criar:**

`src/lib/pdf/generator.ts` - Gerador de PDF
```typescript
import { PDFDocument, rgb } from 'pdf-lib'
// ou
import puppeteer from 'puppeteer'

// Opção 1: pdf-lib (mais leve)
export async function generateQuotePDF(quote: Quote) {
  // Criar PDF programaticamente
  // Salvar em /storage/pdfs/
  // Retornar path e hash
}

// Opção 2: Puppeteer (melhor controle visual)
export async function generateQuotePDF(quote: Quote) {
  // Renderizar template HTML
  // Converter para PDF
  // Salvar em /storage/pdfs/
  // Retornar path e hash
}
```

`src/lib/pdf/template.tsx` - Template HTML da proposta
```typescript
// Baseado no modelo PROPOSTA DE VENDA 2025-JL-247.pdf
// Incluir:
// - Cabeçalho com logo e dados SOIMA
// - Dados do cliente
// - Especificações do equipamento
// - Tabela de itens
// - Valor total destacado
// - NCM/HS Code
// - Condições comerciais (do ProposalTemplate)
// - Garantia
// - Dados bancários
// - Rodapé com responsável comercial
```

**Storage:**
- Criar pasta `/storage/pdfs/` no deploy
- Salvar com nome: `{quoteNumber}-{timestamp}.pdf`
- Registrar no banco: `pdfPath`, `pdfHash`, `pdfGeneratedAt`

### 3. Página de Visualização de Orçamento

`src/app/orcamentos/[id]/page.tsx`
- Exibir todos os dados do orçamento
- Se finalizado: mostrar link para download do PDF
- Se rascunho: botões "Editar" e "Finalizar"
- Admin pode reabrir orçamento finalizado (futuro)

### 4. Módulos Admin Adicionais

**a) Gestão de Usuários**
`src/app/usuarios/page.tsx` - Lista de usuários
`src/app/usuarios/novo/page.tsx` - Criar usuário
`src/app/api/users/route.ts` - CRUD usuários

**b) Relatórios**
`src/app/relatorios/page.tsx`
- Total orçado por período
- Por operador
- Por país/moeda
- Taxa de conversão lead → orçamento
- Gráficos com recharts

**c) Auditoria**
`src/app/auditoria/page.tsx`
- Lista de audit_logs
- Filtros: usuário, ação, período
- Exibir before/after JSON

**d) Configurações**
`src/app/configuracoes/page.tsx`
- Editar ProposalTemplate
- Gerenciar DiscountRules
- Configurar PipelineStages (ordem, cores)

### 5. Componentes UI Faltantes

Alguns componentes shadcn/ui precisam ser adicionados:

```bash
# Adicionar componentes faltantes
# Select, Dialog, Dropdown Menu, Table, etc.
```

Criar manualmente ou usar CLI do shadcn:
```bash
npx shadcn-ui@latest add select
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add table
npx shadcn-ui@latest add badge
```

## 🔧 Configurações Pendentes

### 1. Variáveis de Ambiente

Criar `.env` com:
```env
DATABASE_URL="postgresql://soima:soima123@localhost:5432/soima_crm?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-a-secure-secret-key"
NODE_ENV="development"
```

### 2. Migrations do Prisma

```bash
cd soima-crm
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

### 3. Iniciar Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## 🎨 Padrões de Design

Ao implementar novos componentes, siga:

### Cores
- Primary: `#3B82F6` (azul)
- Success: `#10B981` (verde)
- Warning: `#F59E0B` (amarelo)
- Danger: `#EF4444` (vermelho)
- Muted: `#6B7280` (cinza)

### Espaçamento
- Cards: `p-6` (padding 24px)
- Seções: `space-y-6` (gap 24px)
- Formulários: `space-y-4` (gap 16px)

### Tipografia
- Títulos: `text-3xl font-bold`
- Subtítulos: `text-xl font-semibold`
- Corpo: `text-sm` (padrão)
- Muted: `text-muted-foreground`

### Componentes
- Usar sempre componentes shadcn/ui
- Evitar CSS inline
- Preferir Tailwind classes
- Manter design clean e minimalista

## 📦 Dependências Adicionais

Se necessário, adicionar:

```bash
# Para geração de PDF com Puppeteer
npm install puppeteer

# Para geração de PDF com pdf-lib (mais leve)
npm install pdf-lib

# Para formatação de datas
npm install date-fns

# Para máscaras de input
npm install react-input-mask
```

## 🧪 Testes

Criar testes básicos:

`src/__tests__/lib/utils.test.ts` - Testar funções utilitárias
`src/__tests__/api/clients.test.ts` - Testar rotas de clientes

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

## 🚀 Deploy

### Preparar para Produção

1. Build local:
```bash
npm run build
npm start
```

2. Com Docker:
```bash
docker-compose up -d --build
```

3. Verificar:
- Migrations aplicadas
- Seed executado
- Storage /pdfs criado
- Variáveis de ambiente configuradas

### Plataformas Recomendadas

- **Vercel**: Para Next.js (fácil, automático)
- **Railway**: Para PostgreSQL + App
- **Render**: Alternativa ao Railway
- **AWS**: Para produção enterprise

## 📝 Próximos Passos Prioritários

1. ✅ **Completar módulo de orçamentos**
2. ✅ **Implementar geração de PDF**
3. ⏳ Testar fluxo completo: Lead → Cliente → Orçamento → PDF
4. ⏳ Implementar gestão de usuários (Admin)
5. ⏳ Criar relatórios básicos
6. ⏳ Implementar auditoria completa
7. ⏳ Configurações (templates, descontos, pipeline)
8. ⏳ Testes manuais completos
9. ⏳ Deploy em staging
10. ⏳ Treinamento dos usuários

## 🐛 Issues Conhecidos

Nenhum até o momento. Ao encontrar bugs:

1. Documentar no código com `// TODO: Fix ...`
2. Criar issue no GitHub (se usar)
3. Priorizar conforme criticidade

## 💡 Melhorias Futuras

Após MVP:

- [ ] Assinatura digital de propostas
- [ ] Integração WhatsApp Business API
- [ ] Workflow de aprovação de descontos
- [ ] Upload de fotos de equipamentos
- [ ] Exportação de relatórios (Excel, CSV)
- [ ] Multi-tenant (vários distribuidores)
- [ ] Notificações por email
- [ ] Versão mobile app (React Native)

## 📞 Contato

Para dúvidas técnicas, consultar:
- Documentação Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs
- shadcn/ui: https://ui.shadcn.com

---

**Boa sorte com o desenvolvimento! 🚀**
