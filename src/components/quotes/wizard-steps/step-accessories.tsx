"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus, Trash2, AlertCircle } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { QuoteFormData, QuoteItem } from "../quote-form-wizard"
import { useToast } from "@/components/ui/use-toast"

interface StepAccessoriesProps {
  formData: QuoteFormData
  setFormData: (data: QuoteFormData | ((prev: QuoteFormData) => QuoteFormData)) => void
  products: any[]
  discountRules: any[]
}

export function StepAccessories({ formData, setFormData, products, discountRules }: StepAccessoriesProps) {
  const { toast } = useToast()
  const [selectedProductId, setSelectedProductId] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [discountPercent, setDiscountPercent] = useState(0)

  const accessoryProducts = products.filter(p => p.category === 'ACESSORIO')

  const getMaxDiscount = (productId: string) => {
    const product = products.find(p => p.id === productId)
    if (!product) return 0

    const categoryRule = discountRules.find(
      r => r.category === product.category && !r.isGlobal
    )
    if (categoryRule) return Number(categoryRule.maxDiscountPercent)

    const globalRule = discountRules.find(r => r.isGlobal)
    if (globalRule) return Number(globalRule.maxDiscountPercent)

    return 0
  }

  const handleAddItem = () => {
    if (!selectedProductId) {
      toast({
        title: "Selecione um acessório",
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

    setSelectedProductId("")
    setQuantity(1)
    setDiscountPercent(0)

    toast({
      title: "Acessório adicionado",
    })
  }

  const handleRemoveItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }))
  }

  const accessoryItems = formData.items.filter(item => {
    const product = products.find(p => p.id === item.productId)
    return product?.category === 'ACESSORIO'
  })

  const accessoryTotal = accessoryItems.reduce((acc, item) => acc + item.total, 0)

  const selectedProduct = products.find(p => p.id === selectedProductId)

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Acessórios</h3>
        <p className="text-sm text-muted-foreground">
          Adicione acessórios como sinalizadores, anemômetros, sistemas, etc.
        </p>
      </div>

      {/* Adicionar item */}
      <div className="border rounded-lg p-4 space-y-4">
        <h4 className="font-medium">Adicionar Acessório</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 space-y-2">
            <Label htmlFor="accessoryProduct">Acessório</Label>
            <select
              id="accessoryProduct"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="">Selecione um acessório</option>
              {accessoryProducts.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name} - {formatCurrency(Number(product.basePrice))}
                  {product.priceStatus === 'NEEDS_REVIEW' ? ' ⚠️' : ''}
                </option>
              ))}
            </select>
            {selectedProduct?.priceStatus === 'NEEDS_REVIEW' && (
              <p className="text-xs text-orange-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Este item precisa de revisão de preço
              </p>
            )}
          </div>

          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="accessoryQty">Qtd</Label>
            <Input
              id="accessoryQty"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            />
          </div>

          <div className="md:col-span-3 space-y-2">
            <Label htmlFor="accessoryDiscount">Desconto (%)</Label>
            <Input
              id="accessoryDiscount"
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
      {accessoryItems.length > 0 ? (
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-3 text-sm font-medium">Acessório</th>
                <th className="text-center p-3 text-sm font-medium">Qtd</th>
                <th className="text-right p-3 text-sm font-medium">Valor Unit.</th>
                <th className="text-right p-3 text-sm font-medium">Desc.</th>
                <th className="text-right p-3 text-sm font-medium">Total</th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody>
              {accessoryItems.map((item, index) => {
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
                  Subtotal Acessórios:
                </td>
                <td className="p-3 text-sm font-bold text-right">
                  {formatCurrency(accessoryTotal)}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground border rounded-lg border-dashed">
          <p>Nenhum acessório adicionado</p>
          <p className="text-sm">Adicione acessórios opcionais acima</p>
        </div>
      )}
    </div>
  )
}
