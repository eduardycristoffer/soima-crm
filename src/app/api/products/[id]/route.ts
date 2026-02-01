import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/rbac'
import { createAuditLog } from '@/lib/audit'

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAdmin()
    const data = await request.json()

    const before = await prisma.product.findUnique({
      where: { id: params.id },
    })

    const product = await prisma.product.update({
      where: { id: params.id },
      data,
    })

    await createAuditLog({
      userId: user.id,
      action: 'UPDATE',
      entityType: 'Product',
      entityId: product.id,
      before,
      after: product,
    })

    return NextResponse.json(product)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao atualizar produto' },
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

    const product = await prisma.product.delete({
      where: { id: params.id },
    })

    await createAuditLog({
      userId: user.id,
      action: 'DELETE',
      entityType: 'Product',
      entityId: product.id,
      before: product,
    })

    return NextResponse.json({ message: 'Produto excluído com sucesso' })
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao excluir produto' },
      { status: 500 }
    )
  }
}
