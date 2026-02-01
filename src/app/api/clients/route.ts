import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/rbac'
import { createAuditLog } from '@/lib/audit'

export async function GET() {
  try {
    await requireAuth()

    const clients = await prisma.client.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(clients)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao buscar clientes' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireAuth()
    const data = await request.json()

    const client = await prisma.client.create({
      data,
    })

    await createAuditLog({
      userId: user.id,
      action: 'CREATE',
      entityType: 'Client',
      entityId: client.id,
      after: client,
    })

    return NextResponse.json(client, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao criar cliente' },
      { status: 500 }
    )
  }
}
