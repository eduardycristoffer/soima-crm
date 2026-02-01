import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect, notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Edit, AlertCircle } from "lucide-react"
import { formatCurrency, formatDate, formatDateTime } from "@/lib/utils"
import Link from "next/link"

interface PageProps {
  params: {
    id: string
  }
}

export default async function QuoteDetailPage({ params }: PageProps) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    redirect("/login")
  }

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
    notFound()
  }

  // Verificar permissão
  if (session.user.role !== "ADMIN" && quote.ownerId !== session.user.id) {
    redirect("/orcamentos")
  }

  const statusColors = {
    DRAFT: "bg-yellow-100 text-yellow-800",
    FINALIZED: "bg-green-100 text-green-800",
    CANCELED: "bg-red-100 text-red-800",
  }

  const statusLabels = {
    DRAFT: "Rascunho",
    FINALIZED: "Finalizado",
    CANCELED: "Cancelado",
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{quote.quoteNumber}</h1>
          <p className="text-muted-foreground">
            Criado em {formatDateTime(quote.createdAt)}
          </p>
        </div>
        <div className="flex gap-2">
          <span className={`px-3 py-1 rounded text-sm font-medium ${statusColors[quote.status]}`}>
            {statusLabels[quote.status]}
          </span>
        </div>
      </div>

      {/* Ações */}
      {quote.status === 'FINALIZED' && quote.pdfPath && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-green-600" />
                <div>
                  <p className="font-medium text-green-900">PDF Gerado</p>
                  <p className="text-sm text-green-700">
                    Gerado em {formatDateTime(quote.pdfGeneratedAt!)}
                  </p>
                </div>
              </div>
              <Button asChild>
                <a href={quote.pdfPath} download target="_blank">
                  <Download className="w-4 h-4 mr-2" />
                  Baixar PDF
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {quote.status === 'DRAFT' && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="font-medium text-orange-900">Orçamento em Rascunho</p>
                  <p className="text-sm text-orange-700">
                    Finalize para gerar o PDF oficial
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/orcamentos/${quote.id}/editar`}>
                  <Button variant="outline">
                    <Edit className="w-4 h-4 mr-2" />
                    Editar
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Cliente */}
      <Card>
        <CardHeader>
          <CardTitle>Cliente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Nome</p>
              <p className="font-medium">{quote.client.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">País</p>
              <p className="font-medium">{quote.client.country}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Contato</p>
              <p className="font-medium">{quote.client.contactName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{quote.client.contactEmail}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Equipamento */}
      <Card>
        <CardHeader>
          <CardTitle>Equipamento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Modelo</p>
              <p className="font-medium text-lg">{quote.craneModel}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t">
              <div>
                <p className="text-sm text-muted-foreground">Lança</p>
                <p className="font-medium">{quote.boomLength}m</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Torre</p>
                <p className="font-medium">{quote.towerHeight}m</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Carga Máx</p>
                <p className="font-medium">{quote.maxLoad}kg</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Carga Ponta</p>
                <p className="font-medium">{quote.tipLoad}kg</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Itens */}
      <Card>
        <CardHeader>
          <CardTitle>Itens do Orçamento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 text-sm font-medium">Item</th>
                  <th className="text-center p-3 text-sm font-medium">Qtd</th>
                  <th className="text-right p-3 text-sm font-medium">Valor Unit.</th>
                  <th className="text-right p-3 text-sm font-medium">Desc.</th>
                  <th className="text-right p-3 text-sm font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {quote.items.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-3 text-sm">{item.productName}</td>
                    <td className="p-3 text-sm text-center">{item.quantity}</td>
                    <td className="p-3 text-sm text-right">
                      {formatCurrency(Number(item.unitPrice))}
                    </td>
                    <td className="p-3 text-sm text-right">{item.discountPercent}%</td>
                    <td className="p-3 text-sm text-right font-medium">
                      {formatCurrency(Number(item.total))}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-muted font-medium">
                <tr>
                  <td colSpan={4} className="p-3 text-sm text-right">Subtotal:</td>
                  <td className="p-3 text-sm text-right">
                    {formatCurrency(Number(quote.subtotal))}
                  </td>
                </tr>
                {Number(quote.totalDiscount) > 0 && (
                  <tr className="text-green-600">
                    <td colSpan={4} className="p-3 text-sm text-right">Desconto Total:</td>
                    <td className="p-3 text-sm text-right">
                      -{formatCurrency(Number(quote.totalDiscount))}
                    </td>
                  </tr>
                )}
                <tr className="text-lg">
                  <td colSpan={4} className="p-3 text-right">TOTAL:</td>
                  <td className="p-3 text-right text-primary">
                    {formatCurrency(Number(quote.finalTotal))}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Condições Comerciais */}
      <Card>
        <CardHeader>
          <CardTitle>Condições Comerciais</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Prazo de Entrega</p>
              <p className="font-medium">{quote.deliveryDays} dias</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Validade</p>
              <p className="font-medium">{quote.validityDays} dias</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pagamento</p>
              <p className="font-medium">
                {quote.downPaymentPercent}% entrada + {quote.remainingPercent}% restante
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Financiamento</p>
              <p className="font-medium">
                {quote.hasFinancing ? "Disponível (FINAME)" : "Não disponível"}
              </p>
            </div>
          </div>
          {quote.paymentNotes && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-muted-foreground">Observações</p>
              <p className="text-sm mt-1">{quote.paymentNotes}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Internacional */}
      {quote.country !== "Brasil" && (
        <Card>
          <CardHeader>
            <CardTitle>Informações Internacionais</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Moeda</p>
                <p className="font-medium">{quote.currency}</p>
              </div>
              {quote.exchangeRate && (
                <div>
                  <p className="text-sm text-muted-foreground">Taxa de Câmbio</p>
                  <p className="font-medium">{quote.exchangeRate}</p>
                </div>
              )}
              {quote.incoterm && (
                <div>
                  <p className="text-sm text-muted-foreground">Incoterm</p>
                  <p className="font-medium">{quote.incoterm}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-muted-foreground">NCM/HS Code</p>
                <p className="font-medium">{quote.ncmCode}</p>
              </div>
              {quote.deliveryLocation && (
                <div className="md:col-span-2">
                  <p className="text-sm text-muted-foreground">Local de Entrega</p>
                  <p className="font-medium">{quote.deliveryLocation}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Informações Adicionais */}
      <Card>
        <CardHeader>
          <CardTitle>Informações Adicionais</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Responsável</p>
              <p className="font-medium">{quote.owner.name}</p>
            </div>
            {quote.lead && (
              <div>
                <p className="text-sm text-muted-foreground">Origem</p>
                <p className="font-medium">Lead #{quote.leadId?.substring(0, 8)}</p>
              </div>
            )}
            {quote.notes && (
              <div className="md:col-span-2">
                <p className="text-sm text-muted-foreground">Observações</p>
                <p className="text-sm mt-1">{quote.notes}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
