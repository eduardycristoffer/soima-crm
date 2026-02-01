import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, FileText, Users, TrendingUp } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    return null
  }

  const isAdmin = session.user.role === "ADMIN"

  // Buscar estatísticas
  const [
    totalClients,
    totalQuotes,
    totalLeads,
    quotes,
  ] = await Promise.all([
    prisma.client.count(),
    isAdmin
      ? prisma.quote.count()
      : prisma.quote.count({ where: { ownerId: session.user.id } }),
    isAdmin
      ? prisma.lead.count()
      : prisma.lead.count({ where: { ownerId: session.user.id } }),
    isAdmin
      ? prisma.quote.findMany({
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: { client: true, owner: true },
        })
      : prisma.quote.findMany({
          where: { ownerId: session.user.id },
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: { client: true },
        }),
  ])

  // Calcular total orçado
  const totalValue = quotes.reduce((acc, quote) => acc + Number(quote.finalTotal), 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Bem-vindo de volta, {session.user.name}
        </p>
      </div>

      {/* Cards de estatísticas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Clientes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalClients}</div>
            <p className="text-xs text-muted-foreground">
              {isAdmin ? "Total no sistema" : "Seus clientes"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orçamentos</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalQuotes}</div>
            <p className="text-xs text-muted-foreground">
              {isAdmin ? "Total de propostas" : "Suas propostas"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leads Ativos</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLeads}</div>
            <p className="text-xs text-muted-foreground">
              {isAdmin ? "Total no pipeline" : "Seus leads"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalValue)}</div>
            <p className="text-xs text-muted-foreground">
              Últimos orçamentos
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Orçamentos recentes */}
      <Card>
        <CardHeader>
          <CardTitle>Orçamentos Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          {quotes.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              Nenhum orçamento encontrado
            </p>
          ) : (
            <div className="space-y-4">
              {quotes.map((quote) => (
                <div
                  key={quote.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{quote.client.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {quote.quoteNumber} • {quote.craneModel}
                    </p>
                    {isAdmin && 'owner' in quote && (
                      <p className="text-xs text-muted-foreground">
                        Por: {quote.owner.name}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatCurrency(Number(quote.finalTotal))}</p>
                    <p className="text-xs text-muted-foreground">
                      {quote.status === 'DRAFT' && 'Rascunho'}
                      {quote.status === 'FINALIZED' && 'Finalizado'}
                      {quote.status === 'CANCELED' && 'Cancelado'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
