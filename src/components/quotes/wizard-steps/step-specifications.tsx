"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { QuoteFormData } from "../quote-form-wizard"

interface StepSpecificationsProps {
  formData: QuoteFormData
  setFormData: (data: QuoteFormData | ((prev: QuoteFormData) => QuoteFormData)) => void
}

export function StepSpecifications({ formData, setFormData }: StepSpecificationsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Especificações Técnicas</h3>
        <p className="text-sm text-muted-foreground">
          Defina as características técnicas do equipamento
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="boomLength">Lança (metros) *</Label>
          <Input
            id="boomLength"
            type="number"
            min="0"
            step="0.1"
            value={formData.boomLength || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                boomLength: parseFloat(e.target.value) || 0,
              }))
            }
            required
            placeholder="Ex: 50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="towerHeight">Altura da Torre (metros) *</Label>
          <Input
            id="towerHeight"
            type="number"
            min="0"
            step="0.1"
            value={formData.towerHeight || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                towerHeight: parseFloat(e.target.value) || 0,
              }))
            }
            required
            placeholder="Ex: 39"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxLoad">Carga Máxima (kg) *</Label>
          <Input
            id="maxLoad"
            type="number"
            min="0"
            step="100"
            value={formData.maxLoad || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                maxLoad: parseInt(e.target.value) || 0,
              }))
            }
            required
            placeholder="Ex: 5000"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="tipLoad">Carga na Ponta (kg) *</Label>
          <Input
            id="tipLoad"
            type="number"
            min="0"
            step="100"
            value={formData.tipLoad || ""}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                tipLoad: parseInt(e.target.value) || 0,
              }))
            }
            required
            placeholder="Ex: 1300"
          />
        </div>
      </div>

      <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950">
        <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
          📝 Resumo das Especificações
        </p>
        <div className="grid grid-cols-2 gap-2 text-sm text-blue-800 dark:text-blue-200">
          <div>
            <span className="font-medium">Lança:</span> {formData.boomLength || 0}m
          </div>
          <div>
            <span className="font-medium">Torre:</span> {formData.towerHeight || 0}m
          </div>
          <div>
            <span className="font-medium">Carga Máx:</span> {formData.maxLoad || 0}kg
          </div>
          <div>
            <span className="font-medium">Carga Ponta:</span> {formData.tipLoad || 0}kg
          </div>
        </div>
      </div>
    </div>
  )
}
