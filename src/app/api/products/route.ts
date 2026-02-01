import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/rbac'
import { createAuditLog } from '@/lib/audit'

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { name: 'asc' },
    })

    return NextResponse.json(products)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao buscar produtos' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireAdmin()
    const data = await request.json()

    const product = await prisma.product.create({
      data,
    })

    await createAuditLog({
      userId: user.id,
      action: 'CREATE',
      entityType: 'Product',
      entityId: product.id,
      after: product,
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao criar produto' },
      { status: 500 }
    )
  }
}
