"use client"

import { formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Edit, Trash2, AlertCircle, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"

interface Product {
  id: string
  name: string
  basePrice: any
  priceStatus: string
  isActive: boolean
  notes?: string | null
  compatibility?: string | null
}

interface ProductsListProps {
  products: Product[]
}

export function ProductsList({ products }: ProductsListProps) {
  const { toast } = useToast()
  const router = useRouter()

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Tem certeza que deseja excluir o produto "${name}"?`)) {
      return
    }

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      })

      if (!res.ok) {
        throw new Error('Erro ao excluir produto')
      }

      toast({
        title: "Produto excluído",
        description: "O produto foi removido com sucesso.",
      })

      router.refresh()
    } catch (error) {
      toast({
        title: "Erro ao excluir",
        description: "Não foi possível excluir o produto.",
        variant: "destructive",
      })
    }
  }

  if (products.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-4">
        Nenhum produto nesta categoria
      </p>
    )
  }

  return (
    <div className="space-y-2">
      {products.map((product) => (
        <div
          key={product.id}
          className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
        >
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{product.name}</h3>
                  {product.priceStatus === 'NEEDS_REVIEW' && (
                    <span className="inline-flex items-center gap-1 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                      <AlertCircle className="w-3 h-3" />
                      Precisa Revisar
                    </span>
                  )}
                  {!product.isActive && (
                    <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      Inativo
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {formatCurrency(Number(product.basePrice))}
                  {product.compatibility && ` • ${product.compatibility}`}
                </p>
                {product.notes && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {product.notes}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link href={`/produtos/${product.id}/editar`}>
              <Button variant="ghost" size="icon">
                <Edit className="w-4 h-4" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(product.id, product.name)}
            >
              <Trash2 className="w-4 h-4 text-destructive" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
