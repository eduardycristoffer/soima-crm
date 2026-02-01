"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, FileText, Search, Calendar } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/utils"

interface Quote {
  id: string
  quoteNumber: string
  craneModel: string
  finalTotal: any
  status: string
  createdAt: Date
  client: {
    name: string
  }
  owner: {
    name: string
  }
}

interface QuotesListProps {
  quotes: Quote[]
  isAdmin: boolean
}

export function QuotesList({ quotes, isAdmin }: QuotesListProps) {
  const [search, setSearch] = useState("")

  const filteredQuotes = quotes.filter((quote) =>
    quote.quoteNumber.toLowerCase().includes(search.toLowerCase()) ||
    quote.client.name.toLowerCase().includes(search.toLowerCase()) ||
    quote.craneModel.toLowerCase().includes(search.toLowerCase())
  )

  const statusLabels: Record<string, { label: string; color: string }> = {
    DRAFT: { label: 'Rascunho', color: 'bg-yellow-100 text-yellow-800' },
    FINALIZED: { label: 'Finalizado', color: 'bg-green-100 text-green-800' },
    CANCELED: { label: 'Cancelado', color: 'bg-red-100 text-red-800' },
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="search"
          placeholder="Buscar orçamentos..."
          className="pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredQuotes.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">
          Nenhum orçamento encontrado
        </p>
      ) : (
        <div className="space-y-2">
          {filteredQuotes.map((quote) => (
            <div
              key={quote.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{quote.quoteNumber}</h3>
                      <span className={`text-xs px-2 py-1 rounded ${statusLabels[quote.status].color}`}>
                        {statusLabels[quote.status].label}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {quote.client.name} • {quote.craneModel}
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(quote.createdAt)}
                      </span>
                      {isAdmin && (
                        <span className="text-xs text-muted-foreground">
                          Por: {quote.owner.name}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-bold text-lg">{formatCurrency(Number(quote.finalTotal))}</p>
                </div>
                <Link href={`/orcamentos/${quote.id}`}>
                  <Button variant="ghost" size="icon">
                    <Eye className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
