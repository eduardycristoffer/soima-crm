import { getServerSession } from "next/auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus } from "lucide-react"
import Link from "next/link"
import { QuotesList } from "@/components/quotes/quotes-list"

export default async function QuotesPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    return null
  }

  const isAdmin = session.user.role === "ADMIN"

  const quotes = await prisma.quote.findMany({
    where: isAdmin ? {} : { ownerId: session.user.id },
    include: {
      client: true,
      owner: true,
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Orçamentos</h1>
          <p className="text-muted-foreground">
            Gerencie suas propostas e orçamentos
          </p>
        </div>
        <Link href="/orcamentos/novo">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novo Orçamento
          </Button>
        </Link>
      </div>

      <Card className="p-6">
        <QuotesList quotes={quotes} isAdmin={isAdmin} />
      </Card>
    </div>
  )
}
