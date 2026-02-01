"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Building2, MoreVertical, User } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

interface Stage {
  id: string
  name: string
  color: string
  order: number
}

interface Lead {
  id: string
  name: string
  company?: string | null
  phone: string
  email?: string | null
  origin: string
  notes?: string | null
  stage: Stage
  owner: {
    name: string
  }
}

interface PipelineKanbanProps {
  stages: Stage[]
  leads: Lead[]
  userId: string
  isAdmin: boolean
}

export function PipelineKanban({ stages, leads, userId, isAdmin }: PipelineKanbanProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [draggingLead, setDraggingLead] = useState<string | null>(null)

  async function handleMoveToStage(leadId: string, toStageId: string) {
    try {
      const res = await fetch(`/api/leads/${leadId}/move`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ toStageId }),
      })

      if (!res.ok) {
        throw new Error('Erro ao mover lead')
      }

      toast({
        title: "Lead movido",
        description: "O lead foi movido com sucesso.",
      })

      router.refresh()
    } catch (error) {
      toast({
        title: "Erro ao mover",
        description: "Não foi possível mover o lead.",
        variant: "destructive",
      })
    }
  }

  function getLeadsByStage(stageId: string) {
    return leads.filter(lead => lead.stage.id === stageId)
  }

  const originLabels: Record<string, string> = {
    SITE_FORM: 'Site',
    WHATSAPP: 'WhatsApp',
    MANUAL: 'Manual',
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-4 min-w-max">
        {stages.map((stage) => {
          const stageLeads = getLeadsByStage(stage.id)
          
          return (
            <div key={stage.id} className="flex-shrink-0 w-80">
              <div className="mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: stage.color }}
                    />
                    <h3 className="font-semibold">{stage.name}</h3>
                    <span className="text-sm text-muted-foreground">
                      ({stageLeads.length})
                    </span>
                  </div>
                </div>
              </div>

              <div 
                className="space-y-3 min-h-[500px] p-2 rounded-lg bg-gray-50"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  if (draggingLead) {
                    handleMoveToStage(draggingLead, stage.id)
                    setDraggingLead(null)
                  }
                }}
              >
                {stageLeads.map((lead) => (
                  <Card
                    key={lead.id}
                    draggable
                    onDragStart={() => setDraggingLead(lead.id)}
                    onDragEnd={() => setDraggingLead(null)}
                    className="p-4 cursor-move hover:shadow-md transition-shadow bg-white"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold">{lead.name}</h4>
                          {lead.company && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                              <Building2 className="w-3 h-3" />
                              {lead.company}
                            </div>
                          )}
                        </div>
                        <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600">
                          {originLabels[lead.origin]}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="w-3 h-3" />
                          {lead.phone}
                        </div>
                        {lead.email && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Mail className="w-3 h-3" />
                            {lead.email}
                          </div>
                        )}
                      </div>

                      {lead.notes && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {lead.notes}
                        </p>
                      )}

                      {isAdmin && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground pt-2 border-t">
                          <User className="w-3 h-3" />
                          {lead.owner.name}
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-xs"
                          onClick={() => router.push(`/pipeline/${lead.id}`)}
                        >
                          Ver Detalhes
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}

                {stageLeads.length === 0 && (
                  <div className="text-center text-sm text-muted-foreground py-8">
                    Nenhum lead nesta etapa
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
