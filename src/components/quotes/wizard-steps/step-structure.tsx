"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { QuoteFormData, QuoteItem } from "../quote-form-wizard"
import { useToast } from "@/components/ui/use-toast"

interface StepStructureProps {
  formData: QuoteFormData
  setFormData: (data: QuoteFormData | ((prev: QuoteFormData) => QuoteFormData)) => void
  products: any[]
  discountRules: any[]
}

export function StepStructure({ formData, setFormData, products, discountRules }: StepStructureProps) {
  const { toast } = useToast()
  const [selectedProductId, setSelectedProductId] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [discountPercent, setDiscountPercent] = useState(0)

  const structureProducts = products.filter(p => p.category === 'TORRE_TRAMO')

  const getMaxDiscount = (productId: string) => {
    const product = products.find(p => p.id === productId)
    if (!product) return 0

    // Buscar regra específica da categoria
    const categoryRule = discountRules.find(
      r => r.category === product.category && !r.isGlobal
    )
    if (categoryRule) return Number(categoryRule.maxDiscountPercent)

    // Buscar regra global
    const globalRule = discountRules.find(r => r.isGlobal)
    if (globalRule) return Number(globalRule.maxDiscountPercent)

    return 0
  }

  const handleAddItem = () => {
    if (!selectedProductId) {
      toast({
        title: "Selecione um produto",
        variant: "destructive",
      })
      return
    }

    const product = products.find(p => p.id === selectedProductId)
    if (!product) return

    const maxDiscount = getMaxDiscount(selectedProductId)
    if (discountPercent > maxDiscount) {
      toast({
        title: "Desconto não permitido",
        description: `O desconto máximo para este item é ${maxDiscount}%`,
        variant: "destructive",
      })
      return
    }

    const unitPrice = Number(product.basePrice)
    const discountValue = (unitPrice * discountPercent) / 100
    const finalUnitPrice = unitPrice - discountValue
    const total = finalUnitPrice * quantity

    const newItem: QuoteItem = {
      productId: product.id,
      productName: product.name,
      quantity,
      unitPrice,
      discountPercent,
      discountValue,
      total,
    }

    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem],
    }))

    // Resetar campos
    setSelectedProductId("")
    setQuantity(1)
    setDiscountPercent(0)

    toast({
      title: "Item adicionado",
      description: `${product.name} foi adicionado ao orçamento`,
    })
  }

  const handleRemoveItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }))
  }

  const structureItems = formData.items.filter(item => {
    const product = products.find(p => p.id === item.productId)
    return product?.category === 'TORRE_TRAMO'
  })

  const structureTotal = structureItems.reduce((acc, item) => acc + item.total, 0)

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Estrutura e Torres</h3>
        <p className="text-sm text-muted-foreground">
          Adicione tramos, torres, chassis e componentes estruturais
        </p>
      </div>

      {/* Adicionar item */}
      <div className="border rounded-lg p-4 space-y-4">
        <h4 className="font-medium">Adicionar Item</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 space-y-2">
            <Label htmlFor="structureProduct">Produto</Label>
            <select
              id="structureProduct"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">Selecione um item</option>
              {structureProducts.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name} - {formatCurrency(Number(product.basePrice))}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="quantity">Qtd</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            />
          </div>

          <div className="md:col-span-3 space-y-2">
            <Label htmlFor="discount">Desconto (%)</Label>
            <Input
              id="discount"
              type="number"
              min="0"
              max={selectedProductId ? getMaxDiscount(selectedProductId) : 100}
              step="0.1"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(parseFloat(e.target.value) || 0)}
            />
            {selectedProductId && (
              <p className="text-xs text-muted-foreground">
                Máx: {getMaxDiscount(selectedProductId)}%
              </p>
            )}
          </div>

          <div className="md:col-span-2 flex items-end">
            <Button type="button" onClick={handleAddItem} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar
            </Button>
          </div>
        </div>
      </div>

      {/* Lista de itens */}
      {structureItems.length > 0 ? (
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-3 text-sm font-medium">Item</th>
                <th className="text-center p-3 text-sm font-medium">Qtd</th>
                <th className="text-right p-3 text-sm font-medium">Valor Unit.</th>
                <th className="text-right p-3 text-sm font-medium">Desc.</th>
                <th className="text-right p-3 text-sm font-medium">Total</th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody>
              {structureItems.map((item, index) => {
                const fullIndex = formData.items.indexOf(item)
                return (
                  <tr key={index} className="border-t">
                    <td className="p-3 text-sm">{item.productName}</td>
                    <td className="p-3 text-sm text-center">{item.quantity}</td>
                    <td className="p-3 text-sm text-right">
                      {formatCurrency(item.unitPrice)}
                    </td>
                    <td className="p-3 text-sm text-right">{item.discountPercent}%</td>
                    <td className="p-3 text-sm text-right font-medium">
                      {formatCurrency(item.total)}
                    </td>
                    <td className="p-3">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveItem(fullIndex)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-muted">
              <tr>
                <td colSpan={4} className="p-3 text-sm font-medium text-right">
                  Subtotal Estrutura:
                </td>
                <td className="p-3 text-sm font-bold text-right">
                  {formatCurrency(structureTotal)}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground border rounded-lg border-dashed">
          <p>Nenhum item de estrutura adicionado</p>
          <p className="text-sm">Adicione tramos, torres ou chassis acima</p>
        </div>
      )}
    </div>
  )
}
