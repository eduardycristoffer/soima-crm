"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { QuoteFormData } from "../quote-form-wizard"

interface StepCommercialProps {
  formData: QuoteFormData
  setFormData: (data: QuoteFormData | ((prev: QuoteFormData) => QuoteFormData)) => void
}

export function StepCommercial({ formData, setFormData }: StepCommercialProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Condições Comerciais</h3>
        <p className="text-sm text-muted-foreground">
          Defina prazos e condições de pagamento
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="deliveryDays">Prazo de Entrega (dias) *</Label>
          <Input
            id="deliveryDays"
            type="number"
            min="1"
            value={formData.deliveryDays}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                deliveryDays: parseInt(e.target.value) || 120,
              }))
            }
            required
          />
          <p className="text-xs text-muted-foreground">
            Dias úteis após confirmação do contrato
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="validityDays">Validade da Proposta (dias) *</Label>
          <Input
            id="validityDays"
            type="number"
            min="1"
            value={formData.validityDays}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                validityDays: parseInt(e.target.value) || 15,
              }))
            }
            required
          />
          <p className="text-xs text-muted-foreground">
            Validade desta proposta comercial
          </p>
        </div>
      </div>

      <div className="border-t pt-6">
        <h4 className="font-medium mb-4">Condições de Pagamento</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="downPaymentPercent">Entrada (%)</Label>
            <Input
              id="downPaymentPercent"
              type="number"
              min="0"
              max="100"
              value={formData.downPaymentPercent}
              onChange={(e) => {
                const value = parseInt(e.target.value) || 0
                setFormData((prev) => ({
                  ...prev,
                  downPaymentPercent: value,
                  remainingPercent: 100 - value,
                }))
              }}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="remainingPercent">Restante (%)</Label>
            <Input
              id="remainingPercent"
              type="number"
              value={formData.remainingPercent}
              disabled
              className="bg-muted"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <input
            id="hasFinancing"
            type="checkbox"
            checked={formData.hasFinancing}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, hasFinancing: e.target.checked }))
            }
            className="w-4 h-4 rounded border-input"
          />
          <Label htmlFor="hasFinancing" className="cursor-pointer">
            Disponível via financiamento bancário (FINAME)
          </Label>
        </div>

        <div className="mt-4 space-y-2">
          <Label htmlFor="paymentNotes">Observações sobre Pagamento</Label>
          <textarea
            id="paymentNotes"
            value={formData.paymentNotes}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, paymentNotes: e.target.value }))
            }
            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            placeholder="Detalhes adicionais sobre as condições de pagamento..."
          />
        </div>
      </div>

      <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
        <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
          📋 Resumo das Condições
        </p>
        <div className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
          <p>• Entrega: {formData.deliveryDays} dias após confirmação</p>
          <p>• Validade: {formData.validityDays} dias</p>
          <p>
            • Pagamento: {formData.downPaymentPercent}% entrada +{" "}
            {formData.remainingPercent}% restante
          </p>
          {formData.hasFinancing && <p>• Financiamento bancário disponível</p>}
        </div>
      </div>
    </div>
  )
}
