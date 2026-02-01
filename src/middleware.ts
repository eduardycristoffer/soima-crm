export { default } from "next-auth/middleware"

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/clientes/:path*",
    "/produtos/:path*",
    "/orcamentos/:path*",
    "/pipeline/:path*",
    "/usuarios/:path*",
    "/relatorios/:path*",
    "/auditoria/:path*",
    "/configuracoes/:path*",
  ],
}
