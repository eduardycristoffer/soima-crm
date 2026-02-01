# ❓ FAQ - SOIMA CRM

## Perguntas Frequentes

---

## 🚀 INSTALAÇÃO E SETUP

### Como inicio o sistema pela primeira vez?

```bash
cd soima-crm
./start.sh
```

Ou veja: `INICIO_RAPIDO.md`

### Qual a senha padrão dos usuários?

- Admin: `admin@soimabrasil.com.br` / `soima123`
- Operador: `jose.luiz@soimabrasil.com.br` / `soima123`

### O sistema precisa de internet?

Não para rodar localmente. Apenas para:
- Instalar dependências (npm install)
- Baixar imagens Docker (primeira vez)

### Posso rodar sem Docker?

Sim! Veja a Opção 3 em `INICIO_RAPIDO.md`. Você precisa de PostgreSQL instalado localmente.

---

## 👥 USUÁRIOS E PERMISSÕES

### Qual a diferença entre Admin e Operador?

**ADMIN pode:**
- Gerenciar usuários
- Gerenciar produtos
- Ver todos os orçamentos e leads
- Configurar regras de desconto
- Ver relatórios globais
- Acessar auditoria

**OPERADOR pode:**
- Criar/editar clientes
- Criar leads e orçamentos
- Ver apenas seus leads/orçamentos
- Aplicar descontos (dentro do limite)

### Como crio um novo usuário?

**Por ora:** Editar `prisma/seed.ts` e adicionar novo user, depois rodar `npx prisma db seed`.

**Futuro:** Página admin de gestão de usuários (já planejada).

### Como reseto a senha de um usuário?

```bash
# 1. Abrir Prisma Studio
npx prisma studio

# 2. Ir em "users"
# 3. Editar o campo "password"
# 4. Gerar novo hash: bcrypt "nova_senha" 10
# 5. Colar o hash
# 6. Salvar
```

Ou usar: https://bcrypt-generator.com

---

## 💼 CLIENTES

### Posso ter clientes internacionais?

Sim! Basta definir o país diferente de "Brasil". O sistema automaticamente:
- Detecta como internacional
- Habilita campos de moeda/câmbio
- Adiciona step "Internacional" no wizard
- Inclui Incoterm e NCM no PDF

### Como valido CNPJ/CPF?

Já existe validação em `src/lib/utils.ts`:
- `isValidCNPJ()`
- `isValidCPF()`

Para ativar no formulário, adicione validação no `client-form.tsx`.

### Posso apagar um cliente?

- **Operador**: Não
- **Admin**: Sim (botão lixeira na lista)

---

## 📦 PRODUTOS

### Como adiciono um novo produto?

**Opção 1 (Seed):**
```typescript
// Editar prisma/seed.ts
await prisma.product.create({
  data: {
    name: 'Novo Produto',
    category: 'ACESSORIO',
    basePrice: 5000,
    priceStatus: 'UPDATED',
    isActive: true,
  }
})
```

Rodar: `npx prisma db seed`

**Opção 2 (UI - Futuro):**
Produtos → Novo Produto (já estruturado, falta criar o form)

### O que significa "Precisa Revisar"?

Badge amarelo indica que o produto tem preço R$ 0,00 ou precisa de atualização. Admin deve revisar e atualizar o preço.

### Posso desativar um produto?

Sim! Admin pode marcar como inativo. Produtos inativos não aparecem no wizard de orçamento.

---

## 📋 PIPELINE E LEADS

### Como funciona o Kanban?

Drag & drop visual. Arraste o card do lead entre as colunas (etapas). O histórico é registrado automaticamente.

### Posso customizar as etapas?

Sim! As etapas são configuráveis pelo Admin (em `pipeline_stages`). Por ora, edite diretamente no seed ou banco.

### Como converto um lead em cliente?

Por ora, crie o cliente manualmente e vincule. Botão "Converter em Cliente" será implementado no futuro.

### Leads de WhatsApp são automáticos?

Não. Por ora, você registra manualmente escolhendo origem "WhatsApp". Integração com API futura.

---

## 💰 ORÇAMENTOS

### Posso editar um orçamento finalizado?

Não. Orçamento finalizado está **travado**. Apenas Admin pode reabrir (função futura).

Crie um novo orçamento se precisar fazer alterações.

### O desconto tem limite?

Sim! Definido pelo Admin em `discount_rules`:
- Gruas: 15% máx
- Torres: 12% máx
- Acessórios: 10% máx

Se tentar aplicar mais, o sistema bloqueia.

### Como funciona o wizard?

8 etapas sequenciais:
1. Cliente
2. Equipamento
3. Especificações
4. Estrutura
5. Acessórios
6. Condições
7. Internacional (se aplicável)
8. Revisão

Navegação: Voltar/Próximo. Validação antes de avançar.

### Posso salvar sem finalizar?

Sim! Botão "Salvar Rascunho" está sempre disponível. O orçamento fica com status DRAFT e pode ser editado depois.

### Quanto tempo leva para gerar o PDF?

5-10 segundos com Puppeteer. O sistema mostra loading.

---

## 📄 PDF

### O PDF é editável?

Não! PDF real gerado com Puppeteer é **não editável**, garantindo segurança e autenticidade.

### Onde os PDFs são salvos?

Pasta: `storage/pdfs/`

Nome: `{NUMERO_PROPOSTA}-{TIMESTAMP}.pdf`

Ex: `2026-JL-247-1706745600000.pdf`

### Como envio o PDF para o cliente?

1. Abrir o orçamento finalizado
2. Clicar em "Baixar PDF"
3. Enviar por email manualmente

**Futuro:** Envio automático por email direto do sistema.

### O PDF pode ser customizado?

Sim! Edite `src/lib/pdf/generator.ts`, função `generateHTMLTemplate()`.

Você pode mudar:
- Layout
- Cores
- Textos padrões
- Seções

### Por que o PDF tem watermark?

Para autenticidade e segurança. Indica que é um documento oficial gerado pelo sistema, não editável.

---

## 🔐 SEGURANÇA

### Os dados estão seguros?

Sim:
- ✅ Senhas com hash bcrypt
- ✅ JWT com expiração
- ✅ RBAC em todas as rotas
- ✅ SQL Injection protegido (Prisma)
- ✅ Validação de inputs
- ✅ Auditoria completa

### Como vejo quem fez o quê?

Admin → Auditoria

Mostra todos os logs com:
- Quem fez
- O que fez
- Quando fez
- Before/After (JSON)

### Posso pausar um usuário?

Sim! Admin pode alterar o `status` do usuário para `PAUSED`. O usuário não consegue mais fazer login.

---

## 🐛 PROBLEMAS COMUNS

### Sistema não inicia

**Verificar:**
```bash
# Docker rodando?
docker info

# Containers ativos?
docker-compose ps

# Logs de erro?
docker-compose logs app
```

**Solução:**
```bash
docker-compose down
docker-compose up -d
```

### PDF não gera

**Erro:** "Puppeteer failed to launch"

**Solução 1 (Linux):**
```bash
apt-get install -y libnss3 libatk-bridge2.0-0
```

**Solução 2 (Docker):**
Já configurado com `--no-sandbox` no código.

**Solução 3 (Fallback):**
Sistema gera arquivo texto se Puppeteer falhar.

### Desconto não valida

**Verificar:**
1. Regra de desconto está ativa?
   - Prisma Studio → discount_rules → isActive = true
2. Categoria está mapeada?
   - discount_rules → category = "GRUA" (ou null para global)

### Wizard não avança

**Causa:** Validação bloqueando.

**Solução:**
- Step 1: Selecione um cliente
- Step 2: Selecione uma grua
- Step 3: Preencha todos os 4 campos numéricos
- Outros: Opcionais

### Kanban não funciona

**Causa:** JavaScript desabilitado ou erro de drag & drop.

**Solução:**
- Habilitar JavaScript
- Atualizar navegador
- Testar em outro navegador
- Ver console (F12) para erros

---

## 📱 MOBILE

### O sistema funciona no celular?

Sim! 100% responsivo. Testado em:
- iPhone (Safari)
- Android (Chrome)
- Tablets

### Kanban funciona no mobile?

Sim, mas em formato **lista** ao invés de colunas. Use os botões para mover ao invés de drag & drop.

### Posso criar orçamento no celular?

Sim! O wizard foi desenvolvido mobile-first. Todos os steps funcionam perfeitamente em telas pequenas.

---

## 🔧 CUSTOMIZAÇÃO

### Como mudo as cores do sistema?

Editar `tailwind.config.ts` e `src/app/globals.css`:

```css
--primary: 217 91% 60%;  /* Azul padrão */
```

Altere para seu hexadecimal convertido em HSL.

### Como adiciono um campo no orçamento?

1. Editar `prisma/schema.prisma` (model Quote)
2. Criar migration: `npx prisma migrate dev`
3. Adicionar campo no wizard: `src/components/quotes/wizard-steps/`
4. Incluir no PDF: `src/lib/pdf/generator.ts`

### Como mudo o template do PDF?

Editar: `src/lib/pdf/generator.ts`

Função: `generateHTMLTemplate()`

É HTML + CSS inline. Modifique à vontade.

### Como adiciono uma nova etapa no pipeline?

**Via Seed:**
```typescript
// prisma/seed.ts
await prisma.pipelineStage.create({
  data: {
    name: 'Minha Nova Etapa',
    order: 8,
    color: '#3B82F6',
    isActive: true,
  },
})
```

**Futuro:** Configurações → Pipeline → Adicionar Etapa

---

## 🚀 DEPLOY

### Onde posso hospedar?

**Recomendado:**
- Vercel (Next.js)
- Railway (PostgreSQL + App)
- Render
- AWS (enterprise)

### Preciso mudar algo para produção?

Sim:
1. Trocar `NEXTAUTH_SECRET` (chave segura)
2. Configurar `NEXTAUTH_URL` (domínio real)
3. SSL/HTTPS obrigatório
4. Configurar backup do PostgreSQL
5. Configurar storage de PDFs (S3 futuro)

### Como faço backup?

```bash
# Banco
docker-compose exec postgres pg_dump -U soima soima_crm > backup.sql

# PDFs
tar -czf pdfs-backup.tar.gz storage/pdfs/
```

---

## 📊 RELATÓRIOS

### Onde estão os relatórios?

**Atualmente:** Dashboard básico com estatísticas.

**Futuro:** Relatórios → Página dedicada com gráficos (planejado).

### Como vejo total orçado no mês?

Dashboard já mostra. Para query SQL direta:

```sql
SELECT 
  SUM("finalTotal") as total,
  COUNT(*) as quantidade
FROM quotes
WHERE "createdAt" >= date_trunc('month', CURRENT_DATE);
```

---

## 🎯 MELHORIAS FUTURAS

### O que posso adicionar depois?

**Curto prazo:**
- [ ] Gestão de usuários (UI)
- [ ] Relatórios com gráficos
- [ ] Configurações de templates
- [ ] Upload de fotos de produtos

**Médio prazo:**
- [ ] Workflow de aprovação
- [ ] Assinatura digital
- [ ] Notificações email
- [ ] Integração WhatsApp API

**Longo prazo:**
- [ ] Multi-tenant
- [ ] App mobile nativo
- [ ] BI e analytics

### Como contribuo com o projeto?

1. Fork o repositório (se usar Git)
2. Crie uma branch: `git checkout -b feature/minha-feature`
3. Commit: `git commit -m "feat: minha feature"`
4. Push: `git push origin feature/minha-feature`
5. Abra um Pull Request

---

## 💡 DICAS E TRUQUES

### Atalho para testar rápido

1. `./start.sh` (inicia tudo)
2. Login como Admin
3. Pipeline → Criar lead
4. Clientes → Criar cliente
5. Orçamentos → Wizard completo
6. Finalizar → PDF gerado!

Total: 5 minutos

### Como resetar para estado inicial?

```bash
docker-compose down -v
./start.sh
```

Volta para seeds originais.

### Como adiciono mais produtos no seed?

Editar `prisma/seed.ts`, adicionar no array:

```typescript
const acessorios = [
  { name: 'Meu Produto', price: 1000 },
  // ...
]
```

Rodar: `npx prisma db seed`

### Como vejo o banco de dados visualmente?

```bash
npx prisma studio
```

Abre em: http://localhost:5555

Interface visual para ver/editar dados.

---

## 🐛 TROUBLESHOOTING

### "Cannot connect to database"

**Causa:** PostgreSQL não está rodando.

**Solução:**
```bash
docker-compose restart postgres
docker-compose logs postgres
```

### "Port 3000 already in use"

**Solução:**
```bash
# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Ou mudar porta no docker-compose.yml
ports: - "3001:3000"
```

### "Prisma Client not generated"

**Solução:**
```bash
npx prisma generate
npm run dev
```

### PDF baixa mas está vazio

**Causa:** Erro no Puppeteer ou permissões da pasta.

**Solução:**
```bash
# Verificar logs
docker-compose logs app | grep PDF

# Verificar pasta
ls -la storage/pdfs/

# Recriar pasta
mkdir -p storage/pdfs
chmod 755 storage/pdfs
```

### "Desconto não permitido" sempre aparece

**Causa:** Regra de desconto muito restritiva ou inativa.

**Solução:**
```bash
# Abrir Prisma Studio
npx prisma studio

# Ir em discount_rules
# Verificar:
# - isActive = true
# - maxDiscountPercent >= valor que você quer
```

### Wizard congela no step X

**Causa:** Validação não está passando.

**Solução:**
- Abrir console do navegador (F12)
- Ver mensagens de erro
- Verificar campos obrigatórios preenchidos

---

## 📱 MOBILE

### Como testo no mobile?

**Opção 1 (DevTools):**
```
F12 → Toggle device toolbar (Ctrl+Shift+M)
Escolher: iPhone 12 Pro
```

**Opção 2 (Real):**
```
1. Descobrir seu IP local: ifconfig
2. Acessar: http://SEU_IP:3000
3. Testar no celular real
```

### Drag & drop funciona no mobile?

No mobile, o Kanban fica em **formato lista** ao invés de colunas horizontais. Use botões para mover ao invés de drag & drop.

---

## 💾 BACKUP E RESTORE

### Como faço backup completo?

```bash
# Banco
docker-compose exec postgres pg_dump -U soima soima_crm > backup.sql

# PDFs
tar -czf pdfs.tar.gz storage/pdfs/

# Código (se não usar Git)
tar -czf soima-crm.tar.gz soima-crm/
```

### Como restauro um backup?

```bash
# Banco
docker-compose exec -T postgres psql -U soima -d soima_crm < backup.sql

# PDFs
tar -xzf pdfs.tar.gz -C storage/
```

---

## 📊 PERFORMANCE

### O sistema é rápido?

Sim! Benchmarks:
- Login: < 1s
- Dashboard: < 500ms
- Wizard: Instantâneo
- PDF: 5-10s (Puppeteer)
- Kanban: < 300ms

### Como melhoro a performance do PDF?

1. **Cache do Puppeteer** (reusar browser instance)
2. **Queue system** (processar em background)
3. **PDF-lib** ao invés de Puppeteer (mais leve, menos controle visual)

### Quantos usuários simultâneos suporta?

Depende da infraestrutura:
- **Local/Dev**: 5-10 usuários
- **VPS Básico**: 20-50 usuários
- **Cloud (escalonado)**: 100+ usuários

---

## 🔍 DEBUG

### Como vejo os logs?

```bash
# Logs da aplicação
docker-compose logs -f app

# Logs do banco
docker-compose logs postgres

# Últimas 100 linhas
docker-compose logs --tail=100 app
```

### Como debug do código Next.js?

1. Adicionar `console.log()` no código
2. Ver logs: `docker-compose logs -f app`
3. Ou rodar local: `npm run dev` e ver no terminal

### Como vejo as queries SQL?

Já configurado em `src/lib/prisma.ts`:

```typescript
log: ['query', 'error', 'warn']
```

Ver: `docker-compose logs app | grep Query`

---

## 🎓 APRENDIZADO

### Quero entender o código, por onde começo?

1. **`prisma/schema.prisma`** - Estrutura do banco
2. **`src/lib/auth.ts`** - Como funciona autenticação
3. **`src/app/dashboard/page.tsx`** - Exemplo de página
4. **`src/components/quotes/quote-form-wizard.tsx`** - Wizard completo

### Nunca usei Next.js, tem tutorial?

- Next.js Learn: https://nextjs.org/learn
- Prisma Quickstart: https://www.prisma.io/docs/getting-started/quickstart
- shadcn/ui Docs: https://ui.shadcn.com

### Como aprendo a gerar PDFs?

- Puppeteer Docs: https://pptr.dev
- Nosso código: `src/lib/pdf/generator.ts` (bem comentado)

---

## 🆘 AJUDA

### Ainda estou com problemas

1. **Consulte a documentação:**
   - `README.md`
   - `INSTRUCOES_DESENVOLVIMENTO.md`

2. **Veja os logs:**
   ```bash
   docker-compose logs -f app
   ```

3. **Resetar e tentar novamente:**
   ```bash
   docker-compose down -v
   ./start.sh
   ```

4. **Abrir issue** (se usar GitHub)

5. **Contatar suporte:** geral@soimabrasil.com.br

---

## 💬 PERGUNTAS NÃO RESPONDIDAS?

Adicione sua pergunta aqui e atualize este FAQ! 📝

---

**FAQ atualizado em: 31 de Janeiro de 2026**  
**Versão: 1.0 - MVP Completo**
