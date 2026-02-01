"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Edit, Trash2, Eye, Search } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"

interface Client {
  id: string
  name: string
  type: string
  country: string
  contactName: string
  contactEmail: string
  contactPhone: string
  _count: {
    quotes: number
    leads: number
  }
}

interface ClientsListProps {
  clients: Client[]
  userRole: "ADMIN" | "OPERADOR"
}

export function ClientsList({ clients, userRole }: ClientsListProps) {
  const [search, setSearch] = useState("")
  const { toast } = useToast()
  const router = useRouter()

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(search.toLowerCase()) ||
    client.contactName.toLowerCase().includes(search.toLowerCase()) ||
    client.contactEmail.toLowerCase().includes(search.toLowerCase())
  )

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Tem certeza que deseja excluir o cliente "${name}"?`)) {
      return
    }

    try {
      const res = await fetch(`/api/clients/${id}`, {
        method: 'DELETE',
      })

      if (!res.ok) {
        throw new Error('Erro ao excluir cliente')
      }

      toast({
        title: "Cliente excluído",
        description: "O cliente foi removido com sucesso.",
      })

      router.refresh()
    } catch (error) {
      toast({
        title: "Erro ao excluir",
        description: "Não foi possível excluir o cliente.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="search"
          placeholder="Buscar clientes..."
          className="pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredClients.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">
          Nenhum cliente encontrado
        </p>
      ) : (
        <div className="space-y-2">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div>
                    <h3 className="font-semibold">{client.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {client.contactName} • {client.contactEmail}
                    </p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {client.country}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {client._count.quotes} orçamentos
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {client._count.leads} leads
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link href={`/clientes/${client.id}`}>
                  <Button variant="ghost" size="icon">
                    <Eye className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href={`/clientes/${client.id}/editar`}>
                  <Button variant="ghost" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                </Link>
                {userRole === "ADMIN" && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(client.id, client.name)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
