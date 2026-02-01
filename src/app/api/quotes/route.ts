import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/rbac'
import { createAuditLog } from '@/lib/audit'
import { generateQuoteNumber } from '@/lib/utils'

export async function GET() {
  try {
    const user = await requireAuth()
    const isAdmin = user.role === 'ADMIN'

    const quotes = await prisma.quote.findMany({
      where: isAdmin ? {} : { ownerId: user.id },
      include: {
        client: true,
        owner: true,
        items: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(quotes)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao buscar orçamentos' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireAuth()
    const data = await request.json()

    // Gerar número único do orçamento
    const quoteNumber = generateQuoteNumber()

    // Buscar cliente para pegar o país
    const client = await prisma.client.findUnique({
      where: { id: data.clientId },
    })

    if (!client) {
      return NextResponse.json(
        { message: 'Cliente não encontrado' },
        { status: 404 }
      )
    }

    // Criar orçamento
    const quote = await prisma.quote.create({
      data: {
        quoteNumber,
        clientId: data.clientId,
        ownerId: data.ownerId || user.id,
        leadId: data.leadId,
        status: data.status || 'DRAFT',
        
        // Equipamento
        craneModel: data.craneModel,
        boomLength: data.boomLength,
        towerHeight: data.towerHeight,
        maxLoad: data.maxLoad,
        tipLoad: data.tipLoad,
        
        // Internacional - usar país do cliente
        country: client.country,
        currency: data.currency || 'BRL',
        exchangeRate: data.exchangeRate,
        incoterm: data.incoterm,
        deliveryLocation: data.deliveryLocation,
        ncmCode: data.ncmCode || '84262000',
        includesFreight: data.includesFreight || false,
        freightValue: data.freightValue,
        includesInsurance: data.includesInsurance || false,
        insuranceValue: data.insuranceValue,
        
        // Valores
        subtotal: data.subtotal,
        totalDiscount: data.totalDiscount,
        finalTotal: data.finalTotal,
        
        // Condições
        deliveryDays: data.deliveryDays,
        validityDays: data.validityDays,
        downPaymentPercent: data.downPaymentPercent,
        remainingPercent: data.remainingPercent,
        hasFinancing: data.hasFinancing,
        paymentNotes: data.paymentNotes,
        
        notes: data.notes,
        
        // Itens
        items: {
          create: data.items.map((item: any) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            discountPercent: item.discountPercent,
            discountValue: item.discountValue,
            total: item.total,
          })),
        },
      },
      include: {
        client: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    // Se veio de um lead, atualizar para "Proposta Enviada"
    if (data.leadId) {
      const propostaEnviadaStage = await prisma.pipelineStage.findFirst({
        where: { name: 'Proposta Enviada' },
      })

      if (propostaEnviadaStage) {
        const lead = await prisma.lead.findUnique({
          where: { id: data.leadId },
        })

        await prisma.lead.update({
          where: { id: data.leadId },
          data: { stageId: propostaEnviadaStage.id },
        })

        // Registrar histórico
        if (lead) {
          await prisma.leadHistory.create({
            data: {
              leadId: data.leadId,
              fromStageId: lead.stageId,
              toStageId: propostaEnviadaStage.id,
              movedById: user.id,
            },
          })
        }
      }
    }

    // Log de auditoria
    await createAuditLog({
      userId: user.id,
      action: 'CREATE',
      entityType: 'Quote',
      entityId: quote.id,
      after: quote,
    })

    return NextResponse.json(quote, { status: 201 })
  } catch (error: any) {
    console.error('Erro ao criar orçamento:', error)
    return NextResponse.json(
      { message: error.message || 'Erro ao criar orçamento' },
      { status: 500 }
    )
  }
}
