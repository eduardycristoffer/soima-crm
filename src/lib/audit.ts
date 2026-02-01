import { AuditAction } from '@prisma/client'
import { prisma } from './prisma'

interface AuditLogData {
  userId: string
  action: AuditAction
  entityType: string
  entityId: string
  before?: any
  after?: any
  ip?: string
}

export async function createAuditLog(data: AuditLogData) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: data.userId,
        action: data.action,
        entityType: data.entityType,
        entityId: data.entityId,
        before: data.before ? JSON.parse(JSON.stringify(data.before)) : null,
        after: data.after ? JSON.parse(JSON.stringify(data.after)) : null,
        ip: data.ip,
      },
    })
  } catch (error) {
    console.error('Erro ao criar log de auditoria:', error)
    // Não falhar a operação principal se o log falhar
  }
}

export async function logQuoteAction(
  userId: string,
  action: AuditAction,
  quoteId: string,
  before?: any,
  after?: any
) {
  await createAuditLog({
    userId,
    action,
    entityType: 'Quote',
    entityId: quoteId,
    before,
    after,
  })
}

export async function logLeadAction(
  userId: string,
  action: AuditAction,
  leadId: string,
  before?: any,
  after?: any
) {
  await createAuditLog({
    userId,
    action,
    entityType: 'Lead',
    entityId: leadId,
    before,
    after,
  })
}
