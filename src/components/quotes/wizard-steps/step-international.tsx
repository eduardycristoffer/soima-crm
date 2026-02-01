"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { QuoteFormData } from "../quote-form-wizard"

interface StepInternationalProps {
  formData: QuoteFormData
  setFormData: (data: QuoteFormData | ((prev: QuoteFormData) => QuoteFormData)) => void
}

export function StepInternational({ formData, setFormData }: StepInternationalProps) {
  return (
    <div className="space-y-6">
      <div className="p-4 border border-orange-200 rounded-lg bg-orange-50 dark:bg-orange-950">
        <p className="text-sm font-medium text-orange-900 dark:text-orange-100">
          🌍 Proposta Internacional
        </p>
        <p className="text-xs text-orange-800 dark:text-orange-200 mt-1">
          Configure informações adicionais para exportação
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="currency">Moeda *</Label>
          <select
            id="currency"
            value={formData.currency}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, currency: e.target.value }))
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            required
          >
            <option value="USD">USD - Dólar Americano</option>
            <option value="EUR">EUR - Euro</option>
            <option value="BRL">BRL - Real Brasileiro</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="exchangeRate">Taxa de Câmbio *</Label>
          <Input
            id="exchangeRate"
            type="number"
            min="0"
            step="0.0001"
            value={formData.exchangeRate || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                exchangeRate: parseFloat(e.target.value) || undefined,
              }))
            }
            required
            placeholder="Ex: 5.2345"
          />
          <p className="text-xs text-muted-foreground">
            Taxa travada nesta proposta
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="incoterm">Incoterm *</Label>
          <select
            id="incoterm"
            value={formData.incoterm || ""}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, incoterm: e.target.value }))
            }
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            required
          >
            <option value="">Selecione</option>
            <option value="EXW">EXW - Ex Works</option>
            <option value="FOB">FOB - Free on Board</option>
            <option value="CIF">CIF - Cost, Insurance and Freight</option>
            <option value="DAP">DAP - Delivered at Place</option>
            <option value="DDP">DDP - Delivered Duty Paid</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="ncmCode">NCM / HS Code *</Label>
          <Input
            id="ncmCode"
            value={formData.ncmCode}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, ncmCode: e.target.value }))
            }
            required
            placeholder="Ex: 84262000"
          />
        </div>

        <div className="md:col-span-2 space-y-2">
          <Label htmlFor="deliveryLocation">Local de Entrega *</Label>
          <Input
            id="deliveryLocation"
            value={formData.deliveryLocation || ""}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, deliveryLocation: e.target.value }))
            }
            required
            placeholder="Ex: Porto de Santos, Brasil"
          />
        </div>
      </div>

      <div className="border-t pt-6">
        <h4 className="font-medium mb-4">Frete e Seguro</h4>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <input
              id="includesFreight"
              type="checkbox"
              checked={formData.includesFreight}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  includesFreight: e.target.checked,
                  freightValue: e.target.checked ? prev.freightValue : undefined,
                }))
              }
              className="w-4 h-4 mt-1 rounded border-input"
            />
            <div className="flex-1">
              <Label htmlFor="includesFreight" className="cursor-pointer">
                Frete Incluso
              </Label>
              {formData.includesFreight && (
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.freightValue || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      freightValue: parseFloat(e.target.value) || undefined,
                    }))
                  }
                  placeholder="Valor do frete"
                  className="mt-2"
                />
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <input
              id="includesInsurance"
              type="checkbox"
              checked={formData.includesInsurance}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  includesInsurance: e.target.checked,
                  insuranceValue: e.target.checked ? prev.insuranceValue : undefined,
                }))
              }
              className="w-4 h-4 mt-1 rounded border-input"
            />
            <div className="flex-1">
              <Label htmlFor="includesInsurance" className="cursor-pointer">
                Seguro Incluso
              </Label>
              {formData.includesInsurance && (
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.insuranceValue || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      insuranceValue: parseFloat(e.target.value) || undefined,
                    }))
                  }
                  placeholder="Valor do seguro"
                  className="mt-2"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
