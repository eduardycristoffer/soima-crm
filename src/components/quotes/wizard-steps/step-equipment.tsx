"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { formatCurrency } from "@/lib/utils"
import { QuoteFormData } from "../quote-form-wizard"

interface StepEquipmentProps {
  formData: QuoteFormData
  setFormData: (data: QuoteFormData | ((prev: QuoteFormData) => QuoteFormData)) => void
  products: any[]
}

export function StepEquipment({ formData, setFormData, products }: StepEquipmentProps) {
  const cranes = products.filter(
    p => p.category === 'GRUA' || p.category === 'CONFIGURACAO'
  )

  const selectedProduct = products.find(p => p.name === formData.craneModel)

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Equipamento Principal</h3>
        <p className="text-sm text-muted-foreground">
          Selecione o modelo da grua ou configuração
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="craneModel">Modelo da Grua *</Label>
          <select
            id="craneModel"
            value={formData.craneModel}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, craneModel: e.target.value }))
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            required
          >
            <option value="">Selecione um modelo</option>
            <optgroup label="Gruas">
              {cranes
                .filter((p) => p.category === 'GRUA')
                .map((crane) => (
                  <option key={crane.id} value={crane.name}>
                    {crane.name} - {formatCurrency(Number(crane.basePrice))}
                  </option>
                ))}
            </optgroup>
            <optgroup label="Configurações">
              {cranes
                .filter((p) => p.category === 'CONFIGURACAO')
                .map((crane) => (
                  <option key={crane.id} value={crane.name}>
                    {crane.name} - {formatCurrency(Number(crane.basePrice))}
                  </option>
                ))}
            </optgroup>
          </select>
        </div>

        {selectedProduct && (
          <div className="p-4 border rounded-lg bg-muted/50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Preço Base:</span>
              <span className="text-lg font-bold text-primary">
                {formatCurrency(Number(selectedProduct.basePrice))}
              </span>
            </div>
            {selectedProduct.priceStatus === 'NEEDS_REVIEW' && (
              <p className="text-xs text-orange-600">
                ⚠️ Este produto precisa de revisão de preço
              </p>
            )}
            {selectedProduct.notes && (
              <p className="text-xs text-muted-foreground">{selectedProduct.notes}</p>
            )}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="notes">Observações Técnicas</Label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, notes: e.target.value }))
            }
            className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            placeholder="Informações adicionais sobre o equipamento..."
          />
        </div>
      </div>
    </div>
  )
}
