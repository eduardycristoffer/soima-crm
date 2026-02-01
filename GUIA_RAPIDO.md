# 🚀 Guia Rápido - SOIMA CRM

## ⚡ Início Rápido (5 minutos)

### 1. Iniciar o Sistema

```bash
cd soima-crm
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev
```

Acesse: http://localhost:3000

### 2. Fazer Login

**Admin:** admin@soimabrasil.com.br / soima123
**Operador:** jose.luiz@soimabrasil.com.br / soima123

## 📋 Fluxo de Trabalho Típico

### Como Operador

#### 1. Adicionar um Novo Lead

1. Clique em **Pipeline** no menu
2. Clique em **+ Novo Lead**
3. Preencha os dados básicos
4. Lead aparece na primeira etapa do funil

#### 2. Movimentar Lead no Pipeline

1. Arraste o card do lead entre as colunas
2. Ou use o menu de ações para mover
3. Histórico é registrado automaticamente

#### 3. Converter Lead em Cliente

1. Abra o lead
2. Clique em **Converter em Cliente**
3. Confirme ou edite os dados
4. Cliente é criado automaticamente

#### 4. Criar um Orçamento

1. Vá em **Orçamentos** → **Novo Orçamento**
2. Selecione o cliente (ou crie um novo)
3. **Configuração do Equipamento:**
   - Escolha o modelo da grua
   - Defina: lança, altura torre, cargas
   
4. **Monte a Estrutura:**
   - Selecione base/chassis
   - Adicione tramos necessários
   - Escolha acessórios
   
5. **Condições Comerciais:**
   - Prazo de entrega (padrão: 120 dias)
   - Validade (padrão: 15 dias)
   - Condições de pagamento
   
6. **Para Exportação:**
   - Selecione moeda
   - Defina taxa de câmbio
   - Escolha Incoterm
   - Preencha local de entrega

7. Clique em **Salvar Rascunho** ou **Finalizar e Gerar PDF**

#### 5. Gerar Proposta em PDF

1. Abra o orçamento
2. Revise todos os dados
3. Clique em **Finalizar e Gerar PDF**
4. PDF é gerado e salvo automaticamente
5. Orçamento fica travado (não editável)

### Como Admin

#### Gerenciar Produtos

1. Vá em **Produtos**
2. Veja produtos com badge "Precisa Revisar"
3. Edite preços conforme necessário
4. Ative/desative produtos

#### Configurar Descontos

1. Vá em **Configurações** → **Regras de Desconto**
2. Defina desconto máximo por categoria
3. Configure limite para aprovação
4. Ative/desative regras

#### Gerenciar Pipeline

1. Vá em **Configurações** → **Pipeline**
2. Adicione novas etapas
3. Reordene com drag & drop
4. Personalize cores

#### Ver Relatórios

1. Vá em **Relatórios**
2. Escolha o período
3. Veja gráficos e métricas:
   - Total orçado
   - Por operador
   - Por país/moeda
   - Taxa de conversão

#### Auditar Ações

1. Vá em **Auditoria**
2. Filtre por usuário, ação ou período
3. Veja detalhes de cada mudança (before/after)

## 🎨 Dicas de UX

### Atalhos

- **Dashboard:** Visão geral rápida
- **Busca Global:** Topo da página (Ctrl+K no futuro)
- **Notificações:** Sino no canto superior direito

### Estados de Orçamento

- **🟡 Rascunho:** Pode editar livremente
- **🟢 Finalizado:** Travado, PDF gerado
- **🔴 Cancelado:** Não pode ser reaberto (só Admin)

### Validações

- ❌ Desconto acima do permitido: Sistema bloqueia
- ⚠️ Campos obrigatórios: Marcados com *
- ✅ Feedback visual: Toasts para sucesso/erro

## 🔧 Solução de Problemas

### Erro ao conectar banco

```bash
# Verifique se o PostgreSQL está rodando
docker-compose ps

# Reinicie o container
docker-compose restart postgres
```

### Erro ao gerar PDF

```bash
# Verifique se a pasta existe
mkdir -p storage/pdfs
chmod 755 storage/pdfs
```

### Seed não funciona

```bash
# Limpe e refaça
npx prisma migrate reset
npx prisma db seed
```

## 📞 Perguntas Frequentes

**P: Posso editar um orçamento finalizado?**
R: Não. Apenas Admin pode reabrir (futuro). Crie um novo baseado no anterior.

**P: Como adiciono um novo produto?**
R: Apenas Admin pode adicionar produtos em **Produtos** → **Novo Produto**.

**P: Posso deletar um cliente?**
R: Não. Apenas Admin pode deletar clientes.

**P: Como cancelo um lead?**
R: Mova o lead para a etapa "Perdido" no pipeline.

**P: PDF em inglês ou espanhol?**
R: Futuro. Por ora, todos os PDFs são em português.

## 🎯 Melhores Práticas

1. ✅ **Sempre preencha observações** nos leads e orçamentos
2. ✅ **Movimente leads diariamente** no pipeline
3. ✅ **Revise orçamentos** antes de finalizar (não há volta)
4. ✅ **Use clientes existentes** sempre que possível
5. ✅ **Mantenha dados atualizados** de contato dos clientes

---

**Precisa de ajuda?** Contate o administrador do sistema.
