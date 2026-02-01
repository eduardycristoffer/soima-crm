import { getServerSession } from "next/auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LeadForm } from "@/components/pipeline/lead-form"

export default async function NewLeadPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    return null
  }

  const stages = await prisma.pipelineStage.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  })

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Novo Lead</h1>
        <p className="text-muted-foreground">
          Adicione um novo lead ao pipeline
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informações do Lead</CardTitle>
        </CardHeader>
        <CardContent>
          <LeadForm stages={stages} userId={session.user.id} />
        </CardContent>
      </Card>
    </div>
  )
}
