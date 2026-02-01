import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { QuoteFormWizard } from "@/components/quotes/quote-form-wizard"
import { redirect } from "next/navigation"

interface PageProps {
  searchParams: {
    leadId?: string
    clientId?: string
  }
}

export default async function NewQuotePage({ searchParams }: PageProps) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    redirect("/login")
  }

  // Buscar dados necessários
  const [clients, products, discountRules, template, lead] = await Promise.all([
    prisma.client.findMany({
      orderBy: { name: 'asc' },
    }),
    prisma.product.findMany({
      where: { isActive: true },
      orderBy: { category: 'asc' },
    }),
    prisma.discountRule.findMany({
      where: { isActive: true },
    }),
    prisma.proposalTemplate.findFirst({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    }),
    searchParams.leadId
      ? prisma.lead.findUnique({
          where: { id: searchParams.leadId },
          include: { client: true },
        })
      : null,
  ])

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Novo Orçamento</h1>
        <p className="text-muted-foreground">
          Crie uma nova proposta comercial completa
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Dados do Orçamento</CardTitle>
        </CardHeader>
        <CardContent>
          <QuoteFormWizard
            clients={clients}
            products={products}
            discountRules={discountRules}
            template={template}
            userId={session.user.id}
            prefilledClientId={lead?.clientId || searchParams.clientId}
            leadId={searchParams.leadId}
          />
        </CardContent>
      </Card>
    </div>
  )
}
