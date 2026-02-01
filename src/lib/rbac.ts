import { UserRole } from '@prisma/client'
import { getServerSession } from 'next-auth'
import { authOptions } from './auth'

export async function requireAuth() {
  const session = await getServerSession(authOptions)
  
  if (!session || !session.user) {
    throw new Error('Não autorizado')
  }
  
  return session.user
}

export async function requireAdmin() {
  const user = await requireAuth()
  
  if (user.role !== 'ADMIN') {
    throw new Error('Acesso negado. Apenas administradores.')
  }
  
  return user
}

export function canAccessResource(userRole: UserRole, resourceRole: UserRole[]): boolean {
  return resourceRole.includes(userRole)
}

export const PERMISSIONS = {
  // Usuários
  MANAGE_USERS: ['ADMIN'],
  
  // Produtos
  MANAGE_PRODUCTS: ['ADMIN'],
  VIEW_PRODUCTS: ['ADMIN', 'OPERADOR'],
  
  // Clientes
  MANAGE_CLIENTS: ['ADMIN', 'OPERADOR'],
  DELETE_CLIENTS: ['ADMIN'],
  
  // Orçamentos
  CREATE_QUOTES: ['ADMIN', 'OPERADOR'],
  VIEW_ALL_QUOTES: ['ADMIN'],
  VIEW_OWN_QUOTES: ['ADMIN', 'OPERADOR'],
  DELETE_QUOTES: ['ADMIN'],
  FINALIZE_QUOTES: ['ADMIN', 'OPERADOR'],
  REOPEN_QUOTES: ['ADMIN'],
  
  // Leads
  MANAGE_LEADS: ['ADMIN', 'OPERADOR'],
  VIEW_ALL_LEADS: ['ADMIN'],
  VIEW_OWN_LEADS: ['ADMIN', 'OPERADOR'],
  
  // Pipeline
  MANAGE_PIPELINE_STAGES: ['ADMIN'],
  
  // Templates
  MANAGE_TEMPLATES: ['ADMIN'],
  
  // Relatórios
  VIEW_REPORTS: ['ADMIN'],
  
  // Auditoria
  VIEW_AUDIT_LOGS: ['ADMIN'],
} as const

export function hasPermission(userRole: UserRole, permission: keyof typeof PERMISSIONS): boolean {
  const allowedRoles = PERMISSIONS[permission] as UserRole[]
  return allowedRoles.includes(userRole)
}
