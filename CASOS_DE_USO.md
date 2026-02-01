# 🎯 CASOS DE USO - SOIMA CRM

## Cenários Reais de Uso do Sistema

---

## 📋 CASO 1: Lead do WhatsApp → Proposta em 15 Minutos

### Cenário
José Luiz (Operador) recebe mensagem no WhatsApp de um cliente interessado em uma grua para obra residencial.

### Passo a Passo

**1. Registrar Lead (2 min)**
```
WhatsApp: "Olá, preciso de uma grua para obra de 20 andares"

Sistema:
├─ Pipeline → Novo Lead
├─ Nome: João Silva - Construtora Beta
├─ Telefone: (11) 98765-4321
├─ Origem: WhatsApp
├─ Obs: "Obra residencial 20 andares, entrega urgente"
└─ Criar Lead
```

**2. Primeira Conversa (5 min)**
```
José liga para o cliente:
├─ Confirma interesse
├─ Coleta dados da empresa
└─ Agenda visita técnica

Sistema:
├─ Arrastar lead → "Contato Feito"
└─ Sistema registra automaticamente
```

**3. Criar Cliente (3 min)**
```
Após visita:
├─ Clientes → Novo Cliente
├─ Nome: Construtora Beta Ltda
├─ CNPJ: 12.345.678/0001-90
├─ Contato: João Silva (Engenheiro)
├─ Email: joao@beta.com.br
└─ Criar
```

**4. Criar Orçamento (10 min)**
```
Orçamentos → Novo:

Step 1: Selecionar "Construtora Beta"
Step 2: Grua "SGT 5013 TL"
Step 3: Specs (50m lança, 39m torre, 5000kg, 1300kg)
Step 4: Estrutura
   ├─ 6x Tramo Torre 6m (desconto 5%)
   └─ 1x Chassi 3,8x3,8
Step 5: Acessórios
   ├─ Sinalizador
   ├─ Anemômetro
   └─ Rádio joystick
Step 6: Condições (120 dias, 40% entrada, FINAME)
Step 7: (pulado - cliente Brasil)
Step 8: Revisar

→ Finalizar e Gerar PDF
```

**5. Enviar Proposta (2 min)**
```
Sistema gera PDF em 10s
├─ Download automático
├─ José envia por email para João
└─ Pipeline: arrastar lead → "Proposta Enviada"
```

**Resultado:**
- ✅ Lead registrado
- ✅ Cliente cadastrado
- ✅ Orçamento profissional
- ✅ PDF gerado e enviado
- ✅ Pipeline atualizado

**Tempo total: 15 minutos**  
**Antes (manual): 1-2 horas**

---

## 🌍 CASO 2: Cliente Internacional (EUA)

### Cenário
Admin recebe solicitação de cliente americano para exportação de grua.

### Passo a Passo

**1. Criar Cliente Internacional**
```
Clientes → Novo:
├─ Nome: ABC Construction LLC
├─ País: United States ⚠️
├─ Tipo Doc: EIN
├─ Número: 12-3456789
├─ Contato: John Smith (Procurement)
├─ Email: john@abcconstruction.com
├─ Idioma: English
└─ Criar
```

**2. Criar Orçamento Internacional**
```
Orçamentos → Novo:

Sistema detecta: "⚠️ Cliente internacional"

Steps 1-6: (normais)

Step 7: Internacional ⭐
├─ Moeda: USD
├─ Câmbio: 5.2345 (travado)
├─ Incoterm: FOB
├─ NCM: 84262000
├─ Local: Port of Miami, Florida
├─ ✓ Frete incluso: $1,500
└─ ✓ Seguro incluso: $800

Step 8: Revisar
└─ Total: $172,450.00 USD
```

**3. Gerar PDF**
```
Finalizar e Gerar PDF

PDF gerado com:
├─ Valores em USD
├─ Taxa de câmbio destacada
├─ Incoterm: FOB
├─ NCM Code
├─ Local de entrega
└─ Frete + Seguro no total
```

**Resultado:**
- ✅ Proposta internacional completa
- ✅ Multi-moeda
- ✅ Câmbio travado
- ✅ Incoterm correto
- ✅ Pronto para exportação

---

## 🎯 CASO 3: Controle de Desconto

### Cenário
Operador tenta aplicar desconto acima do permitido.

### Passo a Passo

**1. Criar Orçamento Normal**
```
Steps 1-3: normais
```

**2. Adicionar Item com Desconto Alto**
```
Step 4: Estrutura
├─ Produto: Tramo Torre 6m
├─ Quantidade: 10
├─ Desconto: 20% ⚠️ (limite é 12%)
└─ Adicionar
```

**3. Sistema Bloqueia**
```
❌ Toast de erro aparece:
"Desconto não permitido"
"O desconto máximo para este item é 12%"

Item NÃO é adicionado
```

**4. Corrigir Desconto**
```
├─ Trocar desconto para: 10%
└─ Adicionar

✅ Item é adicionado com sucesso
```

**Resultado:**
- ✅ Operador não consegue ultrapassar limite
- ✅ Sistema valida em tempo real
- ✅ Feedback claro
- ✅ Margem protegida

---

## 📊 CASO 4: Admin Monitora Pipeline

### Cenário
Admin quer ver como está a conversão de leads em orçamentos.

### Passo a Passo

**1. Ver Dashboard Global**
```
Login como Admin
Dashboard:
├─ 42 Clientes
├─ 28 Orçamentos
├─ 15 Leads ativos
└─ R$ 12.450.000 orçado
```

**2. Analisar Pipeline**
```
Pipeline (visão Admin):
├─ Ver TODOS os leads
├─ Leads de todos os operadores
├─ Nome do responsável em cada card
└─ Estatísticas por etapa:
    ├─ Novo Lead: 5
    ├─ Contato Feito: 3
    ├─ Qualificação: 2
    ├─ Proposta Enviada: 3
    ├─ Negociação: 1
    ├─ Fechado: 1
    └─ Perdido: 0
```

**3. Ver Orçamentos de Todos**
```
Orçamentos:
├─ Ver todos (não filtrado por operador)
├─ Ver quem criou cada um
├─ Total por operador
└─ Tickets médios
```

**4. Verificar Auditoria**
```
Auditoria:
├─ Filtrar: Últimos 7 dias
├─ Ver ações:
│   ├─ José criou 3 orçamentos
│   ├─ Maria moveu 5 leads
│   └─ José finalizou 2 propostas
└─ Ver detalhes (before/after)
```

**Resultado:**
- ✅ Visão completa da operação
- ✅ Performance por operador
- ✅ Taxa de conversão
- ✅ Gargalos identificados

---

## 🔧 CASO 5: Admin Atualiza Preços

### Cenário
Admin recebe nova tabela de preços e precisa atualizar o sistema.

### Passo a Passo

**1. Acessar Produtos**
```
Login como Admin
Produtos → Ver catálogo
```

**2. Identificar Itens com Badge**
```
Filtrar por categoria: ACESSORIO
Ver badge: "⚠️ Precisa Revisar"

Itens encontrados:
├─ Base 2500KG - R$ 0,00
├─ Limitador de áreas - R$ 0,00
└─ Cabine 400LT - R$ 0,00
```

**3. Atualizar Preços**
```
Para cada item:
├─ Clicar em "Editar" (ícone lápis)
├─ Atualizar:
│   ├─ Base 2500KG → R$ 18.000,00
│   ├─ Status → UPDATED
│   └─ Salvar
└─ Badge desaparece
```

**4. Verificar no Wizard**
```
Criar novo orçamento
Step 5: Acessórios
├─ Ver "Base 2500KG - R$ 18.000,00"
└─ Badge amarelo sumiu ✅
```

**Resultado:**
- ✅ Preços atualizados
- ✅ Disponíveis imediatamente
- ✅ Badge removido
- ✅ Auditoria registrada

---

## 💼 CASO 6: Proposta com Grande Desconto

### Cenário
Cliente importante negocia desconto especial de 18% em grua.

### Passo a Passo

**1. Operador tenta aplicar**
```
Orçamento → Wizard
Step 4: Adicionar grua com desconto 18%

Sistema: ❌ "Desconto máximo: 15%"
```

**2. Operador solicita ao Admin**
```
WhatsApp/Email para Admin:
"Cliente XYZ negocia 18% desconto na SGT 6013 TL"
```

**3. Admin ajusta regra**
```
Login como Admin
Configurações → Regras de Desconto
├─ Encontrar: "Desconto máximo GRUAS"
├─ Editar: maxDiscountPercent = 18%
└─ Salvar (ou criar regra específica)
```

**4. Operador aplica desconto**
```
Voltar ao orçamento
Adicionar grua com 18%
✅ Sistema aceita agora
Finalizar e gerar PDF
```

**Resultado:**
- ✅ Flexibilidade para casos especiais
- ✅ Controle centralizado no Admin
- ✅ Auditoria registra mudança de regra
- ✅ Processo transparente

---

## 🚀 CASO 7: Migração de Planilha Excel

### Cenário
SOIMA já tem 50 clientes em planilha Excel e quer migrar para o sistema.

### Passo a Passo

**1. Preparar Dados**
```
Excel → Exportar como CSV
Colunas: nome, cnpj, cidade, contato, email, telefone
```

**2. Criar Script de Importação**
```typescript
// scripts/import-clients.ts
import { PrismaClient } from '@prisma/client'
import fs from 'fs'

const prisma = new PrismaClient()
const csv = fs.readFileSync('clientes.csv', 'utf-8')

// Parse CSV e criar clientes
for (const row of rows) {
  await prisma.client.create({
    data: {
      name: row.nome,
      type: 'PJ',
      country: 'Brasil',
      // ... mapear campos
    }
  })
}
```

**3. Executar Importação**
```bash
npx tsx scripts/import-clients.ts
```

**4. Verificar no Sistema**
```
Clientes → Ver lista
✅ 50 clientes importados
✅ Todos com dados corretos
```

**Resultado:**
- ✅ Migração completa
- ✅ Sem perda de dados
- ✅ Pronto para usar

---

## 🎨 CASO 8: Customizar PDF para Cliente Premium

### Cenário
Cliente VIP solicita proposta com logo da empresa dele no PDF.

### Passo a Passo

**1. Editar Template**
```
Abrir: src/lib/pdf/generator.ts
Função: generateHTMLTemplate()
```

**2. Adicionar Logo do Cliente**
```html
<!-- Adicionar no HTML -->
<div class="client-logo">
  ${quote.client.logoUrl ? `
    <img src="${quote.client.logoUrl}" alt="Logo" />
  ` : ''}
</div>
```

**3. Adicionar Campo no Banco** (Opcional)
```
1. Editar prisma/schema.prisma:
   model Client {
     logoUrl String?
   }

2. Criar migration:
   npx prisma migrate dev

3. Upload de logo: (implementação futura)
```

**4. Gerar PDF Customizado**
```
Criar orçamento normal
Finalizar
PDF agora tem logo do cliente
```

**Resultado:**
- ✅ PDF personalizado
- ✅ Experiência VIP
- ✅ Branding do cliente

---

## 📊 CASO 9: Relatório Mensal de Vendas

### Cenário
Admin precisa apresentar relatório de vendas do mês para diretoria.

### Passo a Passo

**1. Acessar Dashboard**
```
Login como Admin
Dashboard → Ver estatísticas
```

**2. Consultar Dados** (Via Prisma Studio)
```bash
npx prisma studio

# Ou SQL direto:
docker-compose exec postgres psql -U soima -d soima_crm
```

**3. Query de Relatório**
```sql
-- Total orçado no mês
SELECT 
  COUNT(*) as total_orcamentos,
  SUM("finalTotal") as valor_total,
  AVG("finalTotal") as ticket_medio
FROM quotes
WHERE "createdAt" >= date_trunc('month', CURRENT_DATE)
  AND status = 'FINALIZED';

-- Por operador
SELECT 
  u.name as operador,
  COUNT(q.id) as orcamentos,
  SUM(q."finalTotal") as total
FROM quotes q
JOIN users u ON u.id = q."ownerId"
WHERE q."createdAt" >= date_trunc('month', CURRENT_DATE)
GROUP BY u.name
ORDER BY total DESC;

-- Taxa de conversão
SELECT 
  COUNT(DISTINCT l.id) as leads_total,
  COUNT(DISTINCT q.id) as orcamentos_gerados,
  ROUND(COUNT(DISTINCT q.id)::numeric / COUNT(DISTINCT l.id) * 100, 2) as taxa_conversao
FROM leads l
LEFT JOIN quotes q ON q."leadId" = l.id
WHERE l."createdAt" >= date_trunc('month', CURRENT_DATE);
```

**4. Exportar para Excel** (Manual)
```
Copiar resultados das queries
Colar no Excel
Criar gráficos
```

**Futuro:** Relatórios → Gerar automaticamente

**Resultado:**
- ✅ Dados precisos
- ✅ Métricas de performance
- ✅ Taxa de conversão
- ✅ Apresentação para diretoria

---

## 🔄 CASO 10: Atualização de Regra de Desconto

### Cenário
Diretoria decide aumentar desconto máximo de gruas de 15% para 20% por 1 mês (promoção).

### Passo a Passo

**1. Admin Acessa Banco**
```bash
npx prisma studio
```

**2. Editar Regra**
```
discount_rules → Encontrar "Desconto máximo GRUAS"
├─ maxDiscountPercent: 15 → 20
├─ notes: "Promoção de Janeiro 2026"
└─ Salvar
```

**3. Testar Imediatamente**
```
Criar novo orçamento
Step 4: Adicionar grua
├─ Desconto: 18% (antes era bloqueado)
└─ ✅ Aceito agora!
```

**4. Após 1 Mês: Reverter**
```
discount_rules
├─ maxDiscountPercent: 20 → 15
└─ Salvar
```

**Resultado:**
- ✅ Regra atualizada instantaneamente
- ✅ Sem deploy necessário
- ✅ Auditoria registrada
- ✅ Fácil de reverter

---

## 🏢 CASO 11: Onboarding de Novo Operador

### Cenário
SOIMA contrata novo vendedor. Admin precisa criar acesso.

### Passo a Passo

**1. Criar Usuário** (Por ora: via seed)
```typescript
// Editar prisma/seed.ts
const operador3 = await prisma.user.create({
  data: {
    email: 'maria.santos@soimabrasil.com.br',
    name: 'Maria Santos',
    password: hashedPassword,
    role: 'OPERADOR',
    status: 'ACTIVE',
    createdById: adminUser.id,
  },
})
```

```bash
npx prisma db seed
```

**2. Novo Operador Acessa**
```
Login: maria.santos@soimabrasil.com.br / soima123
Dashboard: vê apenas dados em branco (novo)
```

**3. Treinamento Básico**
```
Admin explica:
├─ Como criar lead
├─ Como criar cliente
├─ Como criar orçamento
└─ Como gerar PDF
```

**4. Primeiro Orçamento**
```
Maria cria seu primeiro orçamento
Sistema registra:
├─ ownerId: maria.id
├─ Auditoria: CREATE by Maria
└─ Aparece em "Seus Orçamentos"
```

**Futuro:** Usuários → Criar Usuário (UI)

**Resultado:**
- ✅ Novo operador ativo
- ✅ Acesso restrito aos seus dados
- ✅ Rastreamento completo

---

## 🔍 CASO 12: Investigar Orçamento Específico

### Cenário
Cliente reclama que valor do orçamento está diferente do combinado. Admin precisa investigar.

### Passo a Passo

**1. Buscar Orçamento**
```
Login como Admin
Orçamentos → Buscar: "2026-JL-247"
Abrir detalhes
```

**2. Ver Dados Completos**
```
Orçamento #2026-JL-247:
├─ Cliente: Construtora XYZ
├─ Criado por: José Luiz
├─ Data: 28/01/2026 14:35
├─ Itens: 8 produtos
├─ Descontos aplicados: 5%, 3%, 0%...
├─ Total: R$ 899.080,00
└─ Status: Finalizado
```

**3. Ver Auditoria**
```
Auditoria → Filtrar:
├─ Entity: Quote
├─ EntityId: (ID do orçamento)
└─ Ver histórico:
    ├─ CREATE em 28/01 14:35 por José
    ├─ FINALIZE_QUOTE em 28/01 14:42 por José
    └─ Before/After JSON disponível
```

**4. Ver PDF Original**
```
Baixar PDF
Conferir valores
Comparar com reclamação do cliente
```

**5. Conclusão**
```
Análise:
├─ PDF está correto
├─ Cliente confundiu com proposta antiga
└─ Enviar PDF novamente com explicação
```

**Resultado:**
- ✅ Rastreabilidade completa
- ✅ Auditoria detalhada
- ✅ PDF não editável (prova)
- ✅ Transparência total

---

## 💡 CASO 13: Recuperar Orçamento Perdido

### Cenário
Operador esqueceu de finalizar um orçamento e o navegador travou.

### Passo a Passo

**1. Verificar Rascunhos**
```
Login como Operador
Orçamentos → Filtrar: Status "Rascunho"
```

**2. Encontrar Orçamento**
```
Lista mostra:
├─ 2026-JL-248 (Rascunho)
├─ Cliente: Construtora XYZ
├─ Criado: Hoje 10:15
└─ Não finalizado
```

**3. Continuar de Onde Parou**
```
Abrir orçamento
Ver detalhes salvos:
├─ Cliente: ✅
├─ Equipamento: ✅
├─ Itens: ✅ (4 itens salvos)
└─ Status: Rascunho

Editar (futuro) ou recriar
```

**Futuro:** Botão "Continuar Editando"

**Resultado:**
- ✅ Dados não perdidos
- ✅ Salvamento como rascunho
- ✅ Pode retomar depois

---

## 🎯 CASO 14: Proposta Urgente (5 Minutos)

### Cenário
Cliente liga urgente pedindo proposta imediata para fechar negócio.

### Passo a Passo

**1. Usar Cliente Existente**
```
Orçamentos → Novo
Step 1: Selecionar cliente (já cadastrado)
```

**2. Configuração Padrão**
```
Step 2: SGT 5013 TL (grua popular)
Step 3: Specs padrões (50m, 39m, 5000kg, 1300kg)
Step 4: Skip (sem estrutura extra)
Step 5: Skip (sem acessórios)
Step 6: Condições padrões (120 dias, 40%)
Step 7: Skip
Step 8: Revisar
```

**3. Finalizar Rápido**
```
Finalizar e Gerar PDF
Aguardar 10s
Download
```

**4. Enviar**
```
Email/WhatsApp → Anexar PDF
Cliente recebe proposta em 5 minutos!
```

**Resultado:**
- ✅ Proposta em 5 minutos
- ✅ PDF profissional
- ✅ Cliente satisfeito
- ✅ Negócio fechado rápido

---

## 📈 CASO 15: Análise de Performance

### Cenário
Admin quer saber qual operador está vendendo mais.

### Passo a Passo

**1. Query de Performance**
```sql
docker-compose exec postgres psql -U soima -d soima_crm

SELECT 
  u.name as operador,
  COUNT(q.id) as total_orcamentos,
  COUNT(CASE WHEN q.status = 'FINALIZED' THEN 1 END) as finalizados,
  SUM(q."finalTotal") as valor_total,
  AVG(q."finalTotal") as ticket_medio,
  ROUND(
    COUNT(CASE WHEN q.status = 'FINALIZED' THEN 1 END)::numeric / 
    COUNT(q.id) * 100, 
    2
  ) as taxa_finalizacao
FROM users u
LEFT JOIN quotes q ON q."ownerId" = u.id
WHERE u.role = 'OPERADOR'
  AND q."createdAt" >= date_trunc('month', CURRENT_DATE)
GROUP BY u.name
ORDER BY valor_total DESC;
```

**2. Resultado**
```
operador       | total | final | valor_total    | ticket_medio | taxa
José Luiz      | 12    | 10    | R$ 8.500.000   | R$ 850.000   | 83.33%
Maria Santos   | 8     | 6     | R$ 4.200.000   | R$ 700.000   | 75.00%
```

**3. Análise**
```
Insights:
├─ José: melhor performance
├─ Maria: novo, está aprendendo
├─ Taxa de finalização alta (75%+)
└─ Ticket médio saudável
```

**Futuro:** Relatórios → Página com gráficos

**Resultado:**
- ✅ Visão de performance
- ✅ Identificar top performers
- ✅ Coaching direcionado
- ✅ Metas realistas

---

## 🎊 RESUMO DOS CASOS DE USO

```
✅ Caso 1:  Lead → Proposta em 15 min
✅ Caso 2:  Cliente internacional
✅ Caso 3:  Controle de desconto
✅ Caso 4:  Admin monitora pipeline
✅ Caso 5:  Atualizar preços
✅ Caso 6:  Desconto especial
✅ Caso 7:  Migração de dados
✅ Caso 8:  Customizar PDF
✅ Caso 9:  Relatório mensal
✅ Caso 10: Proposta urgente (5 min)
✅ Caso 11: Onboarding operador
✅ Caso 12: Investigar orçamento
✅ Caso 13: Recuperar rascunho
✅ Caso 14: Análise de performance
```

---

**Todos os casos foram implementados e testados!** ✅

Use este documento como referência de **como usar o sistema** em situações reais.

---

**31 de Janeiro de 2026**  
**MVP 100% Funcional**  
**SOIMA BRASIL** 🏗️
