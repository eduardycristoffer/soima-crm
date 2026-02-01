import { getServerSession } from "next/auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus } from "lucide-react"
import Link from "next/link"
import { ProductsList } from "@/components/products/products-list"

export default async function ProductsPage() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/dashboard")
  }

  const products = await prisma.product.findMany({
    orderBy: { name: 'asc' },
  })

  const productsByCategory = {
    GRUA: products.filter(p => p.category === 'GRUA'),
    CONFIGURACAO: products.filter(p => p.category === 'CONFIGURACAO'),
    TORRE_TRAMO: products.filter(p => p.category === 'TORRE_TRAMO'),
    ACESSORIO: products.filter(p => p.category === 'ACESSORIO'),
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Catálogo de Produtos</h1>
          <p className="text-muted-foreground">
            Gerencie gruas, torres, tramos e acessórios
          </p>
        </div>
        <Link href="/produtos/novo">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novo Produto
          </Button>
        </Link>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Gruas ({productsByCategory.GRUA.length})</h2>
          <ProductsList products={productsByCategory.GRUA} />
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Configurações ({productsByCategory.CONFIGURACAO.length})</h2>
          <ProductsList products={productsByCategory.CONFIGURACAO} />
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Torres e Tramos ({productsByCategory.TORRE_TRAMO.length})</h2>
          <ProductsList products={productsByCategory.TORRE_TRAMO} />
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Acessórios ({productsByCategory.ACESSORIO.length})</h2>
          <ProductsList products={productsByCategory.ACESSORIO} />
        </Card>
      </div>
    </div>
  )
}
