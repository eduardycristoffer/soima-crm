"use client"

import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4 bg-gradient-to-br from-blue-50 to-white">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="text-muted-foreground text-lg">Página não encontrada</p>
      <div className="flex gap-4 mt-4">
        <Link
          href="/"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90"
        >
          Ir para Login
        </Link>
        <Link
          href="/dashboard"
          className="px-4 py-2 border border-input rounded-lg font-medium hover:bg-accent"
        >
          Dashboard
        </Link>
      </div>
    </div>
  )
}
