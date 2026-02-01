import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/rbac'
import { logQuoteAction } from '@/lib/audit'
import { generateQuotePDF } from '@/lib/pdf/generator'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()

    // Buscar orçamento
    const quote = await prisma.quote.findUnique({
      where: { id: params.id },
      include: {
        client: true,
        owner: true,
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
        { message: 'Sem permissão para finalizar este orçamento' },
        { status: 403 }
      )
    }

    // Verificar se já está finalizado
    if (quote.status === 'FINALIZED') {
      return NextResponse.json(
        { message: 'Orçamento já está finalizado' },
        { status: 400 }
      )
    }

    // Gerar PDF
    console.log('Gerando PDF para orçamento:', quote.quoteNumber)
    const { path: pdfPath, hash: pdfHash } = await generateQuotePDF(quote as any)

    // Atualizar orçamento
    const updatedQuote = await prisma.quote.update({
      where: { id: params.id },
      data: {
        status: 'FINALIZED',
        pdfPath,
        pdfHash,
        pdfGeneratedAt: new Date(),
        finalizedAt: new Date(),
      },
      include: {
        client: true,
        owner: true,
        items: true,
      },
    })

    // Log de auditoria
    await logQuoteAction(
      user.id,
      'FINALIZE_QUOTE',
      params.id,
      { status: 'DRAFT' },
      { status: 'FINALIZED', pdfPath, pdfHash }
    )

    return NextResponse.json({
      message: 'Orçamento finalizado com sucesso',
      quote: updatedQuote,
      pdfPath,
    })
  } catch (error: any) {
    console.error('Erro ao finalizar orçamento:', error)
    return NextResponse.json(
      { message: error.message || 'Erro ao finalizar orçamento' },
      { status: 500 }
    )
  }
}
