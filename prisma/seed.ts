import { PrismaClient, ProductCategory, PriceStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // ============= LIMPAR DADOS EXISTENTES =============
  console.log('🧹 Limpando dados existentes...')
  await prisma.auditLog.deleteMany()
  await prisma.quoteItem.deleteMany()
  await prisma.quote.deleteMany()
  await prisma.leadHistory.deleteMany()
  await prisma.lead.deleteMany()
  await prisma.client.deleteMany()
  await prisma.product.deleteMany()
  await prisma.discountRule.deleteMany()
  await prisma.pipelineStage.deleteMany()
  await prisma.proposalTemplate.deleteMany()
  await prisma.user.deleteMany()

  // ============= CRIAR USUÁRIOS =============
  console.log('👥 Criando usuários...')
  const hashedPassword = await bcrypt.hash('soima123', 10)
  
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@soimabrasil.com.br',
      name: 'Admin SOIMA',
      password: hashedPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  })

  const operador1 = await prisma.user.create({
    data: {
      email: 'jose.luiz@soimabrasil.com.br',
      name: 'José Luiz',
      password: hashedPassword,
      role: 'OPERADOR',
      status: 'ACTIVE',
      createdById: adminUser.id,
    },
  })

  const operador2 = await prisma.user.create({
    data: {
      email: 'vendas@soimabrasil.com.br',
      name: 'Operador Vendas',
      password: hashedPassword,
      role: 'OPERADOR',
      status: 'ACTIVE',
      createdById: adminUser.id,
    },
  })

  console.log('✅ Usuários criados')

  // ============= CRIAR GRUAS =============
  console.log('🏗️  Criando catálogo de Gruas...')
  
  const gruas = [
    { name: 'SGT 3610 TL', price: 380000, status: 'UPDATED' },
    { name: 'SGT 4510 TL', price: 540000, status: 'UPDATED' },
    { name: 'SGT 5010 TL', price: 600000, status: 'UPDATED' },
    { name: 'SGT 5013 TL', price: 635000, status: 'UPDATED' },
    { name: 'SGT 6013 TL', price: 740000, status: 'UPDATED' },
    { name: 'SGT 6020 TL', price: 1200000, status: 'UPDATED' },
    { name: 'SGT 7020 TL', price: 1550000, status: 'UPDATED' },
  ]

  for (const grua of gruas) {
    await prisma.product.create({
      data: {
        name: grua.name,
        category: 'GRUA' as ProductCategory,
        basePrice: grua.price,
        priceStatus: grua.status as PriceStatus,
        isActive: true,
        notes: 'Grua Torre SOIMA - Preço base sem acessórios',
      },
    })
  }

  // ============= CRIAR CONFIGURAÇÕES DE GRUAS =============
  const configuracoes = [
    { name: 'Grua SGT 3610TL TR + Cabine e joystick', price: 742000 },
    { name: 'Grua SGT 3610TL TR s/ cabine + Controle remoto joystick', price: 712000 },
    { name: 'Grua SGT 3610TL TR s/ cabine + Controle remoto botoeira', price: 0, needsReview: true },
    { name: 'Grua SGT 4510TL TR + Cabine e joystick', price: 855000 },
    { name: 'Grua SGT 4510TL TR s/ cabine + Controle remoto joystick', price: 825000 },
    { name: 'Grua SGT 4510TL TR s/ cabine + Controle remoto botoeira', price: 0, needsReview: true },
  ]

  for (const config of configuracoes) {
    await prisma.product.create({
      data: {
        name: config.name,
        category: 'CONFIGURACAO' as ProductCategory,
        basePrice: config.price,
        priceStatus: config.needsReview ? 'NEEDS_REVIEW' : 'UPDATED',
        isActive: true,
        notes: config.needsReview ? 'Preço precisa ser atualizado' : 'Configuração completa de grua',
      },
    })
  }

  console.log('✅ Gruas criadas')

  // ============= CRIAR TORRES/TRAMOS =============
  console.log('🏗️  Criando catálogo de Torres/Tramos...')
  
  const torres = [
    // Tramos principais
    { name: 'Tramo Torre 12m', price: 39100, model: 'SGT CITY/SGT 3010 TL' },
    { name: 'Tramo Torre 6m', price: 27000, model: 'SGT CITY/SGT 3010 TL' },
    { name: 'Tramo Torre 3m', price: 15800, model: 'SGT CITY/SGT 3010 TL', needsReview: true },
    { name: 'Tramo Telescopagem', price: 17500, model: 'SGT CITY/SGT 3010 TL' },
    { name: 'Tramo Encastrar', price: 7000, model: 'SGT CITY/SGT 3010 TL' },
    
    // Chassi
    { name: 'Chassi 2,8x2,8 MTS', price: 28750, model: 'Base' },
    { name: 'Chassi 3,8x3,8 MTS', price: 34500, model: 'Base' },
    { name: 'Chassi 4,5x4,5 MTS', price: 123750, model: 'SGT 5030 TL', needsReview: true },
    { name: 'Chassi 6x6 MTS', price: 115000, model: 'SGT 6018TL/6515TL' },
    
    // Translação
    { name: 'Translação 3,8 MTS', price: 0, needsReview: true },
    { name: 'Translação 4,5 MTS', price: 0, needsReview: true },
    { name: 'Translação 6 MTS', price: 210000, model: 'SGT 6018TL/6515TL' },
    { name: 'Translação 10 MTS', price: 0, needsReview: true },
    
    // Telescopagem específica
    { name: 'Telescopagem 1,16', price: 85000 },
    { name: 'Telescopagem 1,60 - 3MT', price: 196100 },
    { name: 'Telescopagem 2,18 - 3MT', price: 236800 },
    { name: 'Telescopagem 2,18 - 6MT', price: 0, needsReview: true },
    { name: 'Telescopagem 2,32 - 6MT', price: 0, needsReview: true },
    
    // Torres específicas
    { name: 'Torre 1,16 MTS', price: 10000 },
    { name: 'Torre 1,60 MTS', price: 20000 },
    { name: 'Torre A2-A1', price: 6000 },
    { name: 'Torre A3-A2', price: 11000 },
    { name: 'Torre A5 OU A4-A3', price: 10000 },
    { name: 'Torre C1/B1-2 CAV', price: 25500 },
    { name: 'Torre 1,16 MTS A1/A2', price: 90000 },
    { name: 'Torre 1,16 MTS A3/A5', price: 110000 },
    
    // Anéis e vigas
    { name: 'Anel Escoramento até 3m', price: 10000 },
    { name: 'Anel Escoramento até 4m', price: 8000 },
    { name: 'Viga Escoramento Usada', price: 23000 },
    { name: 'Viga Escoramento Nova', price: 55000 },
  ]

  for (const torre of torres) {
    await prisma.product.create({
      data: {
        name: torre.name,
        category: 'TORRE_TRAMO' as ProductCategory,
        basePrice: torre.price,
        priceStatus: torre.needsReview ? 'NEEDS_REVIEW' : 'UPDATED',
        isActive: true,
        notes: torre.model ? `Compatível com ${torre.model}` : undefined,
        compatibility: torre.model,
      },
    })
  }

  console.log('✅ Torres/Tramos criados')

  // ============= CRIAR ACESSÓRIOS =============
  console.log('🔧 Criando catálogo de Acessórios...')
  
  const acessorios = [
    { name: 'Sinalizador de altura', price: 1500 },
    { name: 'Anemômetro', price: 4000 },
    { name: 'Rádio botões', price: 5000 },
    { name: 'Rádio joystick', price: 25000 },
    { name: 'Sistema hidráulico todos modelos', price: 55000 },
    { name: 'Mão francesa', price: 10000 },
    { name: 'Plataforma de descarga 2000kg', price: 6300 },
    { name: 'GADDA completo', price: 80000 },
    { name: 'ACS + Zoning completo', price: 210000 },
    
    // Bases
    { name: 'Base 2500KG', price: 0, needsReview: true },
    { name: 'Base 5000KG', price: 0, needsReview: true },
    { name: 'Base 6250KG', price: 0, needsReview: true },
    
    // Limitadores
    { name: 'Limitador de áreas', price: 0, needsReview: true },
    { name: 'Anticolisão', price: 0, needsReview: true },
    { name: 'Sistema SOIMA', price: 0, needsReview: true },
    
    // Cabine
    { name: 'Cabine 400LT', price: 0, needsReview: true },
    { name: 'Cabine 500LT', price: 5000 },
    { name: 'Cabine 750LT', price: 0, needsReview: true },
    { name: 'Cabine 1000LT', price: 0, needsReview: true },
    
    // Baldes
    { name: 'Balde Manga 400LT', price: 0, needsReview: true },
    { name: 'Balde Manga 500LT', price: 0, needsReview: true },
    { name: 'Balde Manga 750LT', price: 0, needsReview: true },
    { name: 'Balde Manga 1000LT', price: 0, needsReview: true },
    
    // Porta paletes
    { name: 'Porta Paletes 2000KG', price: 5100 },
    { name: 'Porta Paletes 3000KG', price: 4800 },
    
    // Correntes
    { name: 'Corrente 8MM 2 ganchos 4 MTS', price: 0, needsReview: true },
    { name: 'Corrente 8MM 4 ganchos 4 MTS', price: 0, needsReview: true },
    { name: 'Corrente 10MM 2 ganchos 4 MTS', price: 0, needsReview: true },
    { name: 'Corrente 10MM 4 ganchos 4 MTS', price: 0, needsReview: true },
  ]

  for (const acess of acessorios) {
    await prisma.product.create({
      data: {
        name: acess.name,
        category: 'ACESSORIO' as ProductCategory,
        basePrice: acess.price,
        priceStatus: acess.needsReview ? 'NEEDS_REVIEW' : 'UPDATED',
        isActive: true,
        notes: acess.needsReview ? 'Preço precisa ser atualizado' : undefined,
      },
    })
  }

  console.log('✅ Acessórios criados')

  // ============= CRIAR REGRAS DE DESCONTO =============
  console.log('💰 Criando regras de desconto...')
  
  await prisma.discountRule.create({
    data: {
      name: 'Desconto máximo GRUAS',
      category: 'GRUA',
      maxDiscountPercent: 15,
      isGlobal: false,
      requiresApproval: true,
      approvalThreshold: 50000,
      isActive: true,
    },
  })

  await prisma.discountRule.create({
    data: {
      name: 'Desconto máximo ACESSÓRIOS',
      category: 'ACESSORIO',
      maxDiscountPercent: 10,
      isGlobal: false,
      requiresApproval: false,
      isActive: true,
    },
  })

  await prisma.discountRule.create({
    data: {
      name: 'Desconto máximo TORRES/TRAMOS',
      category: 'TORRE_TRAMO',
      maxDiscountPercent: 12,
      isGlobal: false,
      requiresApproval: false,
      isActive: true,
    },
  })

  await prisma.discountRule.create({
    data: {
      name: 'Desconto global internacional',
      maxDiscountPercent: 8,
      isGlobal: true,
      requiresApproval: true,
      approvalThreshold: 100000,
      isActive: true,
    },
  })

  console.log('✅ Regras de desconto criadas')

  // ============= CRIAR PIPELINE STAGES =============
  console.log('📊 Criando etapas do pipeline...')
  
  const stages = [
    { name: 'Novo Lead', order: 1, color: '#10B981' },
    { name: 'Contato Feito', order: 2, color: '#3B82F6' },
    { name: 'Qualificação', order: 3, color: '#8B5CF6' },
    { name: 'Proposta Enviada', order: 4, color: '#F59E0B' },
    { name: 'Negociação', order: 5, color: '#EF4444' },
    { name: 'Fechado', order: 6, color: '#059669' },
    { name: 'Perdido', order: 7, color: '#6B7280' },
  ]

  for (const stage of stages) {
    await prisma.pipelineStage.create({
      data: stage,
    })
  }

  console.log('✅ Etapas do pipeline criadas')

  // ============= CRIAR TEMPLATE DE PROPOSTA =============
  console.log('📄 Criando template de proposta...')
  
  await prisma.proposalTemplate.create({
    data: {
      version: 1,
      commercialConditions: `CONDIÇÕES COMERCIAIS:
- Prazo de entrega: {{DELIVERY_DAYS}} dias após confirmação do contrato
- Validade da cotação: {{VALIDITY_DAYS}} dias
- NCM: {{NCM_CODE}}

CONDIÇÕES DE PAGAMENTO:
- {{DOWN_PAYMENT}}% com a confirmação da encomenda
- {{REMAINING_PAYMENT}}% restante a combinar
- Via financiamento bancário
- CÓDIGO FINAME 04103186`,

      clientResponsibility: `ITENS DA RESPONSABILIDADE DO CLIENTE:
- GUINDASTE/MUNCK PARA DESCARGA E MONTAGEM
- ATERRAMENTO E ALIMENTAÇÃO ELÉTRICA (LAUDO)
- EXECUÇÃO DE CÁLCULO DE FUNDAÇÃO DE ACORDO COM AS INFORMAÇÕES A FORNECER
- GUINDASTE PARA DESCARGA E MONTAGEM DO EQUIPAMENTO

* SERÁ FORNECIDO O PROJETO AO CLIENTE DE ACORDO COM AS ESPECIFICAÇÕES DA OBRA.`,

      soimaResponsibility: `ITENS DE RESPONSABILIDADE SOIMA:
- FORMAÇÃO DE OPERAÇÃO DO EQUIPAMENTO
- TODA A DOCUMENTAÇÃO REFERENTE À MONTAGEM E DOCUMENTAÇÃO TÉCNICA DA GRUA
- Certificado de Garantia
- Fornecimento de documentação técnica e Manuais em Português
- Certificado de Fabricação de Grua

ITENS DE SEGURANÇA INCLUSOS:
- Limitadores de carga
- Limitadores posição do carro
- Limitadores posição da elevação
- Limitadores posição do giro
- Anemômetro`,

      warranty: `GARANTIA:
- 2 Anos de garantia total – incluindo materiais de desgaste e mecanismos
- 2 Anos de garantia contra defeitos estruturais de fabricação`,

      bankDetails: `DADOS PARA DEPÓSITO:
Soíma Brasil - Ind. e Com. Ltda
CNPJ: 17.007.780/0001/02
Banco do Brasil
Agência 5886-6
Conta Corrente 9910-4`,

      fixedNotes: `EMPRESA:
Soíma Brasil - Ind. e Com. de Equi. p/ Const. Ltda
Vp-2D, QD 04 - MOD. 17 - DAIA, Anápolis - GO, 75132-045
CNPJ: 17.007.780/0001/02
Tel: (62) 3314 2227
geral@soimabrasil.com.br
www.soimabrasil.com.br
Reg. Crea 19815/RF`,

      isActive: true,
    },
  })

  console.log('✅ Template de proposta criado')

  // ============= CRIAR CLIENTES DE EXEMPLO =============
  console.log('👥 Criando clientes de exemplo...')
  
  await prisma.client.create({
    data: {
      name: 'Construir 35 Empreendimentos Imobiliarios S.A',
      type: 'PJ',
      country: 'Brasil',
      address: 'SGAS 910 Conjunto B',
      city: 'Brasília',
      state: 'DF',
      postalCode: '70390-100',
      fiscalDocType: 'CNPJ',
      fiscalDocNumber: '41.816.623/0001-14',
      contactName: 'João Silva',
      contactPosition: 'Gerente de Compras',
      contactPhone: '(61) 3333-4444',
      contactEmail: 'joao.silva@construir35.com.br',
      preferredLanguage: 'pt-BR',
    },
  })

  await prisma.client.create({
    data: {
      name: 'ABC Construction LLC',
      type: 'PJ',
      country: 'United States',
      address: '123 Main Street',
      city: 'Miami',
      state: 'FL',
      postalCode: '33101',
      fiscalDocType: 'EIN',
      fiscalDocNumber: '12-3456789',
      contactName: 'John Smith',
      contactPosition: 'Procurement Manager',
      contactPhone: '+1 305 123-4567',
      contactEmail: 'john.smith@abcconstruction.com',
      preferredLanguage: 'en',
    },
  })

  console.log('✅ Clientes de exemplo criados')

  console.log('✅ Seed concluído com sucesso!')
  console.log('\n📋 Resumo:')
  console.log(`   - Usuários: 3 (1 Admin, 2 Operadores)`)
  console.log(`   - Produtos: ${await prisma.product.count()}`)
  console.log(`   - Clientes: 2`)
  console.log(`   - Pipeline Stages: 7`)
  console.log(`   - Regras de Desconto: 4`)
  console.log(`   - Templates: 1`)
  console.log('\n🔐 Credenciais de acesso:')
  console.log('   Admin: admin@soimabrasil.com.br / soima123')
  console.log('   Operador: jose.luiz@soimabrasil.com.br / soima123')
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
