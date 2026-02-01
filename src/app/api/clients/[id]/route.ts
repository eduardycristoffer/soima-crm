import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth, requireAdmin } from '@/lib/rbac'
import { createAuditLog } from '@/lib/audit'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAuth()

    const client = await prisma.client.findUnique({
      where: { id: params.id },
      include: {
        quotes: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        leads: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    })

    if (!client) {
      return NextResponse.json(
        { message: 'Cliente não encontrado' },
        { status: 404 }
      )
    }

    return NextResponse.json(client)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao buscar cliente' },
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

    const before = await prisma.client.findUnique({
      where: { id: params.id },
    })

    const client = await prisma.client.update({
      where: { id: params.id },
      data,
    })

    await createAuditLog({
      userId: user.id,
      action: 'UPDATE',
      entityType: 'Client',
      entityId: client.id,
      before,
      after: client,
    })

    return NextResponse.json(client)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao atualizar cliente' },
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

    const client = await prisma.client.delete({
      where: { id: params.id },
    })

    await createAuditLog({
      userId: user.id,
      action: 'DELETE',
      entityType: 'Client',
      entityId: client.id,
      before: client,
    })

    return NextResponse.json({ message: 'Cliente excluído com sucesso' })
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao excluir cliente' },
      { status: 500 }
    )
  }
}
