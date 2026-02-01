"use client"

import { formatCurrency } from "@/lib/utils"
import { QuoteFormData } from "../quote-form-wizard"
import { Check } from "lucide-react"

interface StepReviewProps {
  formData: QuoteFormData
  clients: any[]
  products: any[]
}

export function StepReview({ formData, clients, products }: StepReviewProps) {
  const client = clients.find(c => c.id === formData.clientId)
  
  const subtotal = formData.items.reduce((acc, item) => acc + item.total, 0)
  const totalDiscount = formData.items.reduce(
    (acc, item) => acc + item.discountValue * item.quantity,
    0
  )

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Revisão Final</h3>
        <p className="text-sm text-muted-foreground">
          Confira todos os dados antes de finalizar
        </p>
      </div>

      {/* Cliente */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Check className="w-5 h-5 text-green-600" />
          <h4 className="font-medium">Cliente</h4>
        </div>
        <div className="space-y-1 text-sm">
          <p><span className="font-medium">Nome:</span> {client?.name}</p>
          <p><span className="font-medium">País:</span> {client?.country}</p>
        </div>
      </div>

      {/* Equipamento */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Check className="w-5 h-5 text-green-600" />
          <h4 className="font-medium">Equipamento</h4>
        </div>
        <div className="space-y-1 text-sm">
          <p><span className="font-medium">Modelo:</span> {formData.craneModel}</p>
          <p>
            <span className="font-medium">Especificações:</span> Lança {formData.boomLength}m
            | Torre {formData.towerHeight}m | Carga {formData.maxLoad}kg
          </p>
        </div>
      </div>

      {/* Itens */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Check className="w-5 h-5 text-green-600" />
          <h4 className="font-medium">Itens ({formData.items.length})</h4>
        </div>
        <div className="space-y-2">
          {formData.items.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span>
                {item.productName} x{item.quantity}
                {item.discountPercent > 0 && ` (-${item.discountPercent}%)`}
              </span>
              <span className="font-medium">{formatCurrency(item.total)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Condições */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Check className="w-5 h-5 text-green-600" />
          <h4 className="font-medium">Condições Comerciais</h4>
        </div>
        <div className="space-y-1 text-sm">
          <p>• Prazo de entrega: {formData.deliveryDays} dias</p>
          <p>• Validade: {formData.validityDays} dias</p>
          <p>
            • Pagamento: {formData.downPaymentPercent}% entrada +{" "}
            {formData.remainingPercent}% restante
          </p>
          {formData.hasFinancing && <p>• Financiamento disponível (FINAME)</p>}
        </div>
      </div>

      {/* Internacional */}
      {formData.isInternational && (
        <div className="border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Check className="w-5 h-5 text-green-600" />
            <h4 className="font-medium">Informações Internacionais</h4>
          </div>
          <div className="space-y-1 text-sm">
            <p>• Moeda: {formData.currency}</p>
            {formData.exchangeRate && <p>• Câmbio: {formData.exchangeRate}</p>}
            {formData.incoterm && <p>• Incoterm: {formData.incoterm}</p>}
            <p>• NCM: {formData.ncmCode}</p>
            {formData.deliveryLocation && (
              <p>• Local de entrega: {formData.deliveryLocation}</p>
            )}
          </div>
        </div>
      )}

      {/* Totais */}
      <div className="border rounded-lg p-6 bg-primary/5">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span className="font-medium">{formatCurrency(subtotal)}</span>
          </div>
          {totalDiscount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Desconto Total:</span>
              <span className="font-medium">-{formatCurrency(totalDiscount)}</span>
            </div>
          )}
          <div className="border-t pt-3 flex justify-between">
            <span className="text-lg font-bold">VALOR TOTAL:</span>
            <span className="text-2xl font-bold text-primary">
              {formatCurrency(subtotal)}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 border border-blue-200 rounded-lg bg-blue-50 dark:bg-blue-950">
        <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
          ✅ Tudo Pronto!
        </p>
        <p className="text-xs text-blue-800 dark:text-blue-200">
          Clique em "Finalizar e Gerar PDF" para criar a proposta oficial. O orçamento
          será travado e não poderá ser editado após a finalização.
        </p>
      </div>
    </div>
  )
}
