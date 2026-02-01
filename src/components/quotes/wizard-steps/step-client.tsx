"use client"

import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { QuoteFormData } from "../quote-form-wizard"

interface StepClientProps {
  formData: QuoteFormData
  setFormData: (data: QuoteFormData | ((prev: QuoteFormData) => QuoteFormData)) => void
  clients: any[]
  onClientChange: (clientId: string) => void
}

export function StepClient({ formData, setFormData, clients, onClientChange }: StepClientProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Selecione o Cliente</h3>
        <p className="text-sm text-muted-foreground">
          Escolha o cliente para este orçamento ou crie um novo
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="clientId">Cliente *</Label>
          <select
            id="clientId"
            value={formData.clientId}
            onChange={(e) => onClientChange(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            required
          >
            <option value="">Selecione um cliente</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name} - {client.country}
              </option>
            ))}
          </select>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => window.open('/clientes/novo', '_blank')}
          className="w-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          Criar Novo Cliente
        </Button>
      </div>

      {formData.clientId && (
        <div className="p-4 border rounded-lg bg-muted/50">
          <p className="text-sm font-medium">Cliente selecionado:</p>
          <p className="text-sm text-muted-foreground">
            {clients.find(c => c.id === formData.clientId)?.name}
          </p>
          {clients.find(c => c.id === formData.clientId)?.country !== "Brasil" && (
            <p className="text-xs text-orange-600 mt-2">
              ⚠️ Cliente internacional - campos adicionais serão solicitados
            </p>
          )}
        </div>
      )}
    </div>
  )
}
