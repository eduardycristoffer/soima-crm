# ⚡ COMANDOS ÚTEIS - SOIMA CRM

## Referência rápida de comandos para desenvolvimento e operação

---

## 🚀 INICIALIZAÇÃO

### Primeira Vez (Setup Completo)
```bash
cd soima-crm
npm install
cp .env.example .env
docker-compose up -d
sleep 15
docker-compose exec app npx prisma migrate dev --name init
docker-compose exec app npx prisma db seed
```

### Script Automático (Recomendado)
```bash
cd soima-crm
./start.sh
```

### Desenvolvimento Local (Sem Docker)
```bash
npm install
npx prisma generate
npx prisma migrate dev
npx prisma db seed
npm run dev
```

---

## 🐳 DOCKER

### Iniciar Sistema
```bash
docker-compose up -d
```

### Parar Sistema
```bash
docker-compose down
```

### Ver Logs
```bash
# Logs em tempo real
docker-compose logs -f app

# Últimas 100 linhas
docker-compose logs --tail=100 app

# Logs do PostgreSQL
docker-compose logs postgres
```

### Reiniciar Containers
```bash
docker-compose restart
```

### Rebuild (Após Mudanças no Código)
```bash
docker-compose up -d --build
```

### Resetar Tudo (Apaga Dados!)
```bash
docker-compose down -v
./start.sh
```

### Acessar Container
```bash
# App
docker-compose exec app sh

# PostgreSQL
docker-compose exec postgres psql -U soima -d soima_crm
```

---

## 💾 BANCO DE DADOS (Prisma)

### Gerar Client
```bash
npx prisma generate
```

### Criar Migration
```bash
npx prisma migrate dev --name nome_da_migration
```

### Aplicar Migrations (Produção)
```bash
npx prisma migrate deploy
```

### Resetar Banco (Desenvolvimento)
```bash
npx prisma migrate reset
```

### Push Schema (Sem Migration)
```bash
npx prisma db push
```

### Executar Seed
```bash
npx prisma db seed

# Ou com Docker
docker-compose exec app npx prisma db seed
```

### Abrir Prisma Studio (Visualizar Dados)
```bash
npx prisma studio

# Ou com Docker
docker-compose exec app npx prisma studio
```

Abre em: http://localhost:5555

---

## 📦 NPM

### Instalar Dependências
```bash
npm install
```

### Adicionar Nova Dependência
```bash
npm install nome-do-pacote
```

### Remover Dependência
```bash
npm uninstall nome-do-pacote
```

### Atualizar Dependências
```bash
npm update
```

### Verificar Vulnerabilidades
```bash
npm audit
npm audit fix
```

---

## 🔧 DESENVOLVIMENTO

### Servidor de Desenvolvimento
```bash
npm run dev
```

Abre em: http://localhost:3000

### Build de Produção
```bash
npm run build
npm start
```

### Lint
```bash
npm run lint
```

### Type Check
```bash
npx tsc --noEmit
```

---

## 🧹 LIMPEZA

### Limpar node_modules
```bash
rm -rf node_modules
npm install
```

### Limpar .next
```bash
rm -rf .next
npm run dev
```

### Limpar Tudo (Restart)
```bash
rm -rf node_modules .next
npm install
npx prisma generate
npm run dev
```

### Limpar PDFs Gerados
```bash
rm -rf storage/pdfs/*
```

---

## 🔍 DEBUG

### Ver Queries do Prisma
```bash
# Adicionar no .env
DATABASE_URL="...?connection_limit=10&pool_timeout=20"

# Logs de query
# Já configurado em src/lib/prisma.ts
```

### Ver Logs do Next.js
```bash
# Development
npm run dev

# Production
docker-compose logs -f app
```

### Inspecionar Banco Diretamente
```bash
docker-compose exec postgres psql -U soima -d soima_crm

# Comandos úteis no psql:
\dt                  # Listar tabelas
\d users             # Descrever tabela
SELECT * FROM users; # Query
\q                   # Sair
```

---

## 📊 QUERIES ÚTEIS (SQL)

### Ver Total de Registros
```sql
SELECT 
  (SELECT COUNT(*) FROM users) as usuarios,
  (SELECT COUNT(*) FROM clients) as clientes,
  (SELECT COUNT(*) FROM products) as produtos,
  (SELECT COUNT(*) FROM leads) as leads,
  (SELECT COUNT(*) FROM quotes) as orcamentos;
```

### Ver Orçamentos com Valor Total
```sql
SELECT 
  "quoteNumber",
  "finalTotal",
  "status",
  "createdAt"
FROM quotes
ORDER BY "createdAt" DESC
LIMIT 10;
```

### Ver Logs de Auditoria Recentes
```sql
SELECT 
  action,
  "entityType",
  "createdAt"
FROM audit_logs
ORDER BY "createdAt" DESC
LIMIT 20;
```

### Ver Leads por Etapa
```sql
SELECT 
  ps.name as etapa,
  COUNT(l.id) as total
FROM pipeline_stages ps
LEFT JOIN leads l ON l."stageId" = ps.id
GROUP BY ps.name, ps.order
ORDER BY ps.order;
```

---

## 🧪 TESTES

### Teste Rápido do Sistema
```bash
# 1. Iniciar
./start.sh

# 2. Acessar
open http://localhost:3000

# 3. Login
# admin@soimabrasil.com.br / soima123

# 4. Criar orçamento
# Seguir wizard completo

# 5. Verificar PDF gerado
ls -lh storage/pdfs/
```

### Resetar e Testar Novamente
```bash
docker-compose exec app npx prisma migrate reset
docker-compose exec app npx prisma db seed
```

---

## 📝 GIT (Se Usar Controle de Versão)

### Inicializar Repositório
```bash
cd soima-crm
git init
git add .
git commit -m "feat: MVP completo SOIMA CRM"
```

### Criar Branch
```bash
git checkout -b feature/nome-feature
```

### Commit
```bash
git add .
git commit -m "feat: adiciona nova funcionalidade"
```

### Push
```bash
git push origin main
```

---

## 🚀 DEPLOY

### Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Configurar variáveis:
# - DATABASE_URL
# - NEXTAUTH_URL
# - NEXTAUTH_SECRET
```

### Railway
```bash
# Instalar Railway CLI
npm i -g @railway/cli

# Login
railway login

# Deploy
railway up
```

### Docker Produção
```bash
# Build
docker build -t soima-crm .

# Run
docker run -p 3000:3000 \
  -e DATABASE_URL="..." \
  -e NEXTAUTH_URL="..." \
  -e NEXTAUTH_SECRET="..." \
  soima-crm
```

---

## 📊 MONITORAMENTO

### Ver Status dos Containers
```bash
docker-compose ps
```

### Ver Uso de Recursos
```bash
docker stats
```

### Ver Espaço em Disco
```bash
docker system df
```

### Limpar Volumes Não Usados
```bash
docker volume prune
```

---

## 🔐 SEGURANÇA

### Gerar NEXTAUTH_SECRET
```bash
openssl rand -base64 32
```

### Alterar Senha de Usuário (Prisma Studio)
```bash
# 1. Abrir Prisma Studio
npx prisma studio

# 2. Ir em "users"
# 3. Editar o campo "password"
# 4. Usar hash bcrypt (gerar online ou com bcrypt.hash)
```

### Ver Logs de Auditoria
```bash
# Com Prisma Studio
npx prisma studio
# → audit_logs

# Ou SQL direto
docker-compose exec postgres psql -U soima -d soima_crm
SELECT * FROM audit_logs ORDER BY "createdAt" DESC LIMIT 20;
```

---

## 🛠️ TROUBLESHOOTING

### Porta 3000 Ocupada
```bash
# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Erro "Cannot find module @prisma/client"
```bash
npx prisma generate
npm run dev
```

### Erro no Puppeteer (PDF)
```bash
# Instalar dependências (Linux)
apt-get install -y \
  libnss3 \
  libatk-bridge2.0-0 \
  libx11-xcb1 \
  libxcomposite1 \
  libxdamage1

# Ou usar flag no código (já configurado)
args: ['--no-sandbox']
```

### Banco não conecta
```bash
# Verificar se PostgreSQL está rodando
docker-compose ps postgres

# Reiniciar PostgreSQL
docker-compose restart postgres

# Ver logs
docker-compose logs postgres
```

### Seed falha
```bash
# Limpar banco e refazer
docker-compose exec app npx prisma migrate reset
docker-compose exec app npx prisma db seed
```

---

## 📚 ATALHOS ÚTEIS

### Desenvolvimento Completo
```bash
# Terminal 1: App
npm run dev

# Terminal 2: Prisma Studio
npx prisma studio

# Terminal 3: Logs
docker-compose logs -f postgres
```

### Reset Rápido
```bash
docker-compose down -v && ./start.sh
```

### Build e Testar Produção Local
```bash
npm run build
npm start
```

### Ver Tamanho do Build
```bash
npm run build
du -sh .next
```

---

## 🎯 COMANDOS POR TAREFA

### Adicionar Novo Produto
```bash
# 1. Editar prisma/seed.ts
# 2. Rodar seed
npx prisma db seed
```

### Criar Nova Migration
```bash
# 1. Editar prisma/schema.prisma
# 2. Criar migration
npx prisma migrate dev --name nome_descritivo
```

### Backup do Banco
```bash
docker-compose exec postgres pg_dump -U soima soima_crm > backup.sql
```

### Restaurar Backup
```bash
docker-compose exec -T postgres psql -U soima -d soima_crm < backup.sql
```

### Exportar Dados
```bash
# Via Prisma Studio
npx prisma studio
# Copiar/colar dados

# Ou SQL direto
docker-compose exec postgres psql -U soima -d soima_crm \
  -c "COPY (SELECT * FROM quotes) TO STDOUT WITH CSV HEADER" > quotes.csv
```

---

## 📦 DEPENDÊNCIAS

### Ver Dependências Instaladas
```bash
npm list --depth=0
```

### Ver Versão de Pacote
```bash
npm list next
npm list prisma
```

### Atualizar Pacote Específico
```bash
npm update next
npm update @prisma/client
```

---

## ✅ CHECKLIST DE COMANDOS ESSENCIAIS

```
DIARIAMENTE:
□ npm run dev              (desenvolvimento)
□ docker-compose logs -f   (monitorar)

SEMANALMENTE:
□ npm update               (atualizar deps)
□ docker-compose down -v   (limpar)
□ ./start.sh               (reiniciar limpo)

MENSALMENTE:
□ npm audit                (segurança)
□ git commit               (versionar)
□ backup do banco          (segurança)
```

---

## 🎓 RECURSOS EXTERNOS

### Documentação
- Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs
- shadcn/ui: https://ui.shadcn.com
- Puppeteer: https://pptr.dev

### Ferramentas Online
- Generate bcrypt: https://bcrypt-generator.com
- Test regex: https://regex101.com
- JSON formatter: https://jsonformatter.org
- Color picker: https://coolors.co

---

## 📞 COMANDOS DE SUPORTE

### Informações do Sistema
```bash
# Versões
node --version
npm --version
docker --version

# Info do Docker
docker info

# Info dos containers
docker-compose ps
docker-compose top
```

### Exportar Logs para Arquivo
```bash
docker-compose logs app > logs-app.txt
docker-compose logs postgres > logs-db.txt
```

---

## 🎉 COMANDOS RÁPIDOS (Copy-Paste)

### Iniciar Tudo
```bash
cd soima-crm && ./start.sh && docker-compose logs -f app
```

### Resetar Banco
```bash
docker-compose exec app npx prisma migrate reset && docker-compose exec app npx prisma db seed
```

### Ver Últimos Orçamentos
```bash
docker-compose exec postgres psql -U soima -d soima_crm -c "SELECT \"quoteNumber\", \"finalTotal\", status FROM quotes ORDER BY \"createdAt\" DESC LIMIT 5;"
```

### Backup Rápido
```bash
docker-compose exec postgres pg_dump -U soima soima_crm > backup-$(date +%Y%m%d-%H%M%S).sql
```

---

**Salve este arquivo! Use como referência rápida no dia a dia.** 📌

_Última atualização: 31 de Janeiro de 2026_
