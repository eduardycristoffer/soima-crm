import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/rbac'
import { createAuditLog } from '@/lib/audit'

export async function GET() {
  try {
    const user = await requireAuth()
    const isAdmin = user.role === 'ADMIN'

    const leads = await prisma.lead.findMany({
      where: isAdmin ? {} : { ownerId: user.id },
      include: {
        stage: true,
        owner: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(leads)
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao buscar leads' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireAuth()
    const data = await request.json()

    const lead = await prisma.lead.create({
      data: {
        ...data,
        ownerId: data.ownerId || user.id,
      },
    })

    await createAuditLog({
      userId: user.id,
      action: 'CREATE',
      entityType: 'Lead',
      entityId: lead.id,
      after: lead,
    })

    return NextResponse.json(lead, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Erro ao criar lead' },
      { status: 500 }
    )
  }
}
