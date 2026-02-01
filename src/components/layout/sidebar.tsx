"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  Workflow,
  Settings,
  LogOut,
  Building2,
  TrendingUp,
  History,
} from "lucide-react"
import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  role: "ADMIN" | "OPERADOR"
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()

  const adminLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/clientes", label: "Clientes", icon: Users },
    { href: "/produtos", label: "Produtos", icon: Package },
    { href: "/orcamentos", label: "Orçamentos", icon: FileText },
    { href: "/pipeline", label: "Pipeline", icon: Workflow },
    { href: "/usuarios", label: "Usuários", icon: Building2 },
    { href: "/relatorios", label: "Relatórios", icon: TrendingUp },
    { href: "/auditoria", label: "Auditoria", icon: History },
    { href: "/configuracoes", label: "Configurações", icon: Settings },
  ]

  const operadorLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/clientes", label: "Clientes", icon: Users },
    { href: "/orcamentos", label: "Orçamentos", icon: FileText },
    { href: "/pipeline", label: "Pipeline", icon: Workflow },
  ]

  const links = role === "ADMIN" ? adminLinks : operadorLinks

  return (
    <aside className="w-64 bg-white border-r border-border h-screen sticky top-0 flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white text-xl font-bold">S</span>
          </div>
          <div>
            <h1 className="font-bold text-lg">SOIMA</h1>
            <p className="text-xs text-muted-foreground">CRM Sistema</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {links.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href || pathname.startsWith(link.href + "/")
          
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-destructive"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut className="w-5 h-5 mr-3" />
          Sair
        </Button>
      </div>
    </aside>
  )
}
