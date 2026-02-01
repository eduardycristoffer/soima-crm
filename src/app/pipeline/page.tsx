import { getServerSession } from "next/auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { PipelineKanban } from "@/components/pipeline/pipeline-kanban"

export default async function PipelinePage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user) {
    return null
  }

  const isAdmin = session.user.role === "ADMIN"

  // Buscar etapas do pipeline
  const stages = await prisma.pipelineStage.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  })

  // Buscar leads
  const leads = await prisma.lead.findMany({
    where: isAdmin ? {} : { ownerId: session.user.id },
    include: {
      stage: true,
      owner: true,
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pipeline de Vendas</h1>
          <p className="text-muted-foreground">
            Gerencie seus leads e oportunidades
          </p>
        </div>
        <Link href="/pipeline/novo">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novo Lead
          </Button>
        </Link>
      </div>

      <PipelineKanban 
        stages={stages} 
        leads={leads} 
        userId={session.user.id}
        isAdmin={isAdmin}
      />
    </div>
  )
}
