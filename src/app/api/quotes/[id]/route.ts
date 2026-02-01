import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth, requireAdmin } from '@/lib/rbac'
import { createAuditLog } from '@/lib/audit'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()

    const quote = await prisma.quote.findUnique({
      where: { id: params.id },
      include: {
        client: true,
        owner: true,
        lead: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    if (!quote) {
      return NextResponse.json(
        { message: 'Orçamento não encontrado' },
        { status: 404 }
      )
    }

    // Verificar permissão
    if (user.role !== 'ADMIN' && quote.ownerId !== user.id) {
      return NextResponse.json(
        { message: 'Sem permissão para ver este orçamento' },
        { status: 403 }
      )
    }

    return NextResponse.json(quote)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao buscar orçamento' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const data = await request.json()

    const quote = await prisma.quote.findUnique({
      where: { id: params.id },
    })

    if (!quote) {
      return NextResponse.json(
        { message: 'Orçamento não encontrado' },
        { status: 404 }
      )
    }

    // Verificar se está finalizado
    if (quote.status === 'FINALIZED' && user.role !== 'ADMIN') {
      return NextResponse.json(
        { message: 'Orçamento finalizado não pode ser editado' },
        { status: 403 }
      )
    }

    // Verificar permissão
    if (user.role !== 'ADMIN' && quote.ownerId !== user.id) {
      return NextResponse.json(
        { message: 'Sem permissão para editar este orçamento' },
        { status: 403 }
      )
    }

    const updatedQuote = await prisma.quote.update({
      where: { id: params.id },
      data,
      include: {
        client: true,
        owner: true,
        items: true,
      },
    })

    await createAuditLog({
      userId: user.id,
      action: 'UPDATE',
      entityType: 'Quote',
      entityId: params.id,
      before: quote,
      after: updatedQuote,
    })

    return NextResponse.json(updatedQuote)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao atualizar orçamento' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAdmin()

    const quote = await prisma.quote.delete({
      where: { id: params.id },
    })

    await createAuditLog({
      userId: user.id,
      action: 'DELETE',
      entityType: 'Quote',
      entityId: params.id,
      before: quote,
    })

    return NextResponse.json({ message: 'Orçamento excluído com sucesso' })
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao excluir orçamento' },
      { status: 500 }
    )
  }
}
