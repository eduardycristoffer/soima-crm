import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/rbac'
import { logLeadAction } from '@/lib/audit'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const { toStageId } = await request.json()

    const lead = await prisma.lead.findUnique({
      where: { id: params.id },
      include: { stage: true },
    })

    if (!lead) {
      return NextResponse.json(
        { message: 'Lead não encontrado' },
        { status: 404 }
      )
    }

    // Verificar permissão
    if (user.role !== 'ADMIN' && lead.ownerId !== user.id) {
      return NextResponse.json(
        { message: 'Sem permissão para mover este lead' },
        { status: 403 }
      )
    }

    const fromStageId = lead.stageId

    // Atualizar lead
    const updatedLead = await prisma.lead.update({
      where: { id: params.id },
      data: { stageId: toStageId },
    })

    // Criar histórico
    await prisma.leadHistory.create({
      data: {
        leadId: params.id,
        fromStageId,
        toStageId,
        movedById: user.id,
      },
    })

    // Log de auditoria
    await logLeadAction(
      user.id,
      'MOVE_LEAD',
      params.id,
      { stageId: fromStageId },
      { stageId: toStageId }
    )

    return NextResponse.json(updatedLead)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao mover lead' },
      { status: 500 }
    )
  }
}
