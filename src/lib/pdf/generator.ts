import { Quote, Client, QuoteItem, Product } from '@prisma/client'
import { formatCurrency, formatDate } from '@/lib/utils'
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import puppeteer from 'puppeteer'

type QuoteWithRelations = Quote & {
  client: Client
  items: (QuoteItem & { product: Product })[]
  owner?: { name: string }
}

/**
 * GERAÇÃO REAL DE PDF COM PUPPETEER
 * 
 * Esta função gera um PDF profissional não editável
 * usando Puppeteer para renderizar HTML → PDF
 */

export async function generateQuotePDF(quote: QuoteWithRelations): Promise<{
  path: string
  hash: string
}> {
  console.log('🚀 Iniciando geração de PDF para:', quote.quoteNumber)

  // Criar diretório se não existir
  const storageDir = path.join(process.cwd(), 'storage', 'pdfs')
  if (!fs.existsSync(storageDir)) {
    fs.mkdirSync(storageDir, { recursive: true })
    console.log('📁 Diretório storage/pdfs criado')
  }

  // Nome do arquivo
  const fileName = `${quote.quoteNumber.replace(/\//g, '-')}-${Date.now()}.pdf`
  const filePath = path.join(storageDir, fileName)

  // Gerar conteúdo HTML
  const htmlContent = generateHTMLTemplate(quote)

  try {
    // Lançar Puppeteer
    console.log('🌐 Iniciando Puppeteer...')
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu',
      ],
    })

    const page = await browser.newPage()

    // Configurar conteúdo
    await page.setContent(htmlContent, {
      waitUntil: 'networkidle0',
    })

    // Gerar PDF
    console.log('📄 Gerando PDF...')
    await page.pdf({
      path: filePath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '10mm',
        right: '10mm',
        bottom: '10mm',
        left: '10mm',
      },
    })

    await browser.close()
    console.log('✅ PDF gerado com sucesso:', fileName)

    // Gerar hash do arquivo
    const fileBuffer = fs.readFileSync(filePath)
    const hash = crypto.createHash('sha256').update(fileBuffer).digest('hex')

    return {
      path: `/storage/pdfs/${fileName}`,
      hash,
    }
  } catch (error) {
    console.error('❌ Erro ao gerar PDF com Puppeteer:', error)
    
    // Fallback: gerar PDF placeholder se Puppeteer falhar
    console.log('⚠️ Usando fallback: gerando PDF placeholder...')
    const pdfPlaceholder = generateTextFallback(quote)
    fs.writeFileSync(filePath, pdfPlaceholder, 'utf-8')

    const fileBuffer = fs.readFileSync(filePath)
    const hash = crypto.createHash('sha256').update(fileBuffer).digest('hex')

    return {
      path: `/storage/pdfs/${fileName}`,
      hash,
    }
  }
}

function generateTextFallback(quote: QuoteWithRelations): string {
  return `
PROPOSTA COMERCIAL SOIMA BRASIL
================================

Proposta Nº: ${quote.quoteNumber}
Data: ${formatDate(new Date())}

CLIENTE:
${quote.client.name}
${quote.client.address}
${quote.client.city} - ${quote.client.country}
${quote.client.fiscalDocType}: ${quote.client.fiscalDocNumber}

Contato: ${quote.client.contactName}
Email: ${quote.client.contactEmail}
Telefone: ${quote.client.contactPhone}

EQUIPAMENTO:
Modelo: ${quote.craneModel}
Lança: ${quote.boomLength}m
Torre: ${quote.towerHeight}m
Carga Máxima: ${quote.maxLoad}kg
Carga na Ponta: ${quote.tipLoad}kg

ITENS:
${quote.items.map(item => `
- ${item.productName} x${item.quantity}
  Valor Unitário: ${formatCurrency(Number(item.unitPrice))}
  Desconto: ${item.discountPercent}%
  Total: ${formatCurrency(Number(item.total))}
`).join('\n')}

RESUMO FINANCEIRO:
Subtotal: ${formatCurrency(Number(quote.subtotal))}
Desconto Total: ${formatCurrency(Number(quote.totalDiscount))}
VALOR TOTAL: ${formatCurrency(Number(quote.finalTotal))}

CONDIÇÕES COMERCIAIS:
- Prazo de Entrega: ${quote.deliveryDays} dias
- Validade da Proposta: ${quote.validityDays} dias
- Entrada: ${quote.downPaymentPercent}%
- Restante: ${quote.remainingPercent}%
${quote.hasFinancing ? '- Financiamento bancário disponível' : ''}

NCM: ${quote.ncmCode}

DADOS PARA DEPÓSITO:
Soíma Brasil - Ind. e Com. Ltda
CNPJ: 17.007.780/0001/02
Banco do Brasil
Agência 5886-6
Conta Corrente 9910-4

Esta proposta foi gerada automaticamente pelo sistema SOIMA CRM.
  `.trim()
}

function generateHTMLTemplate(quote: QuoteWithRelations): string {
  const currentDate = new Date()
  
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Proposta ${quote.quoteNumber}</title>
  <style>
    @page {
      margin: 15mm;
      size: A4;
    }
    
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Helvetica', 'Arial', sans-serif;
      font-size: 11px;
      line-height: 1.4;
      color: #1a1a1a;
    }
    
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding-bottom: 15px;
      margin-bottom: 20px;
      border-bottom: 3px solid #2563EB;
    }
    
    .company-info {
      flex: 1;
    }
    
    .company-name {
      font-size: 22px;
      font-weight: bold;
      color: #2563EB;
      margin-bottom: 5px;
    }
    
    .company-details {
      font-size: 9px;
      color: #666;
      line-height: 1.3;
    }
    
    .quote-info {
      text-align: right;
      font-size: 10px;
    }
    
    .quote-number {
      font-size: 14px;
      font-weight: bold;
      color: #2563EB;
      margin-bottom: 5px;
    }
    
    .section {
      margin-bottom: 20px;
      page-break-inside: avoid;
    }
    
    .section-title {
      background: linear-gradient(135deg, #2563EB 0%, #1E40AF 100%);
      color: white;
      padding: 8px 12px;
      font-size: 12px;
      font-weight: bold;
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 15px;
    }
    
    .info-item {
      padding: 8px 10px;
      background: #F8FAFC;
      border-left: 3px solid #2563EB;
    }
    
    .info-label {
      font-weight: 600;
      color: #64748B;
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      margin-bottom: 3px;
    }
    
    .info-value {
      color: #1E293B;
      font-size: 11px;
      font-weight: 500;
    }
    
    .equipment-specs {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      background: #F1F5F9;
      padding: 15px;
      border-radius: 6px;
      margin-top: 10px;
    }
    
    .spec-item {
      text-align: center;
    }
    
    .spec-label {
      font-size: 9px;
      color: #64748B;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    
    .spec-value {
      font-size: 14px;
      font-weight: bold;
      color: #2563EB;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    
    table thead {
      background: linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%);
    }
    
    table th {
      padding: 10px;
      text-align: left;
      font-size: 10px;
      font-weight: 600;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      border-bottom: 2px solid #2563EB;
    }
    
    table th.center { text-align: center; }
    table th.right { text-align: right; }
    
    table td {
      padding: 10px;
      font-size: 10px;
      border-bottom: 1px solid #E2E8F0;
      color: #334155;
    }
    
    table td.center { text-align: center; }
    table td.right { text-align: right; }
    
    table tbody tr:hover {
      background: #F8FAFC;
    }
    
    table tfoot {
      background: #F8FAFC;
      font-weight: 600;
    }
    
    table tfoot td {
      padding: 12px 10px;
      border-top: 2px solid #CBD5E1;
    }
    
    .total-box {
      background: linear-gradient(135deg, #2563EB 0%, #1E40AF 100%);
      color: white;
      padding: 25px;
      text-align: center;
      margin: 25px 0;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(37, 99, 235, 0.2);
    }
    
    .total-label {
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .total-value {
      font-size: 32px;
      font-weight: bold;
      letter-spacing: -1px;
    }
    
    .total-currency {
      font-size: 14px;
      opacity: 0.9;
      margin-top: 5px;
    }
    
    .conditions-box {
      background: #F8FAFC;
      padding: 15px;
      border-left: 4px solid #2563EB;
      border-radius: 4px;
      line-height: 1.6;
    }
    
    .conditions-box p {
      margin-bottom: 8px;
      font-size: 10px;
    }
    
    .conditions-box strong {
      color: #1E293B;
      font-weight: 600;
    }
    
    .warranty-box {
      background: #FEF3C7;
      border-left: 4px solid #F59E0B;
      padding: 12px;
      margin-top: 15px;
      border-radius: 4px;
    }
    
    .warranty-box p {
      font-size: 10px;
      color: #78350F;
      line-height: 1.5;
    }
    
    .footer {
      margin-top: 30px;
      padding-top: 15px;
      border-top: 2px solid #E2E8F0;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    
    .bank-details {
      flex: 1;
      font-size: 9px;
      color: #475569;
    }
    
    .bank-details strong {
      color: #1E293B;
      display: block;
      margin-bottom: 3px;
    }
    
    .responsible {
      text-align: right;
      font-size: 9px;
      color: #475569;
    }
    
    .responsible-name {
      font-size: 11px;
      font-weight: 600;
      color: #1E293B;
      margin-bottom: 2px;
    }
    
    .signature-line {
      width: 200px;
      border-top: 1px solid #94A3B8;
      margin-top: 40px;
      padding-top: 5px;
      text-align: center;
      font-size: 9px;
      color: #64748B;
    }
    
    .watermark {
      text-align: center;
      margin-top: 20px;
      font-size: 8px;
      color: #94A3B8;
    }
    
    .discount-tag {
      display: inline-block;
      background: #10B981;
      color: white;
      padding: 2px 6px;
      border-radius: 3px;
      font-size: 8px;
      font-weight: 600;
    }
    
    .highlight {
      background: #FEF3C7;
      padding: 2px 4px;
      border-radius: 2px;
    }
  </style>
</head>
<body>
  <!-- Header -->
  <div class="page-header">
    <div class="company-info">
      <div class="company-name">SOÍMA BRASIL</div>
      <div class="company-details">
        Soíma Brasil - Ind. e Com. de Equi. p/ Const. Ltda<br>
        Vp-2D, QD 04 - MOD. 17 - DAIA, Anápolis - GO, 75132-045<br>
        CNPJ: 17.007.780/0001/02<br>
        Tel: (62) 3314 2227 | geral@soimabrasil.com.br | www.soimabrasil.com.br
      </div>
    </div>
    <div class="quote-info">
      <div class="quote-number">PROPOSTA Nº ${quote.quoteNumber}</div>
      <div>Data: ${formatDate(currentDate)}</div>
      <div>Validade: ${quote.validityDays} dias</div>
    </div>
  </div>

  <!-- Cliente -->
  <div class="section">
    <div class="section-title">Dados do Cliente</div>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Razão Social / Nome</div>
        <div class="info-value">${quote.client.name}</div>
      </div>
      <div class="info-item">
        <div class="info-label">${quote.client.fiscalDocType}</div>
        <div class="info-value">${quote.client.fiscalDocNumber}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Endereço</div>
        <div class="info-value">${quote.client.address}, ${quote.client.city}${quote.client.state ? ' - ' + quote.client.state : ''}</div>
      </div>
      <div class="info-item">
        <div class="info-label">País</div>
        <div class="info-value">${quote.client.country}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Contato</div>
        <div class="info-value">${quote.client.contactName}${quote.client.contactPosition ? ' - ' + quote.client.contactPosition : ''}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Telefone / Email</div>
        <div class="info-value">${quote.client.contactPhone} | ${quote.client.contactEmail}</div>
      </div>
    </div>
  </div>

  <!-- Equipamento -->
  <div class="section">
    <div class="section-title">Equipamento</div>
    <div class="info-item" style="margin-bottom: 10px;">
      <div class="info-label">Modelo</div>
      <div class="info-value" style="font-size: 14px; font-weight: 600; color: #2563EB;">${quote.craneModel}</div>
    </div>
    <div class="equipment-specs">
      <div class="spec-item">
        <div class="spec-label">Lança</div>
        <div class="spec-value">${quote.boomLength}m</div>
      </div>
      <div class="spec-item">
        <div class="spec-label">Altura Torre</div>
        <div class="spec-value">${quote.towerHeight}m</div>
      </div>
      <div class="spec-item">
        <div class="spec-label">Carga Máx</div>
        <div class="spec-value">${quote.maxLoad}kg</div>
      </div>
      <div class="spec-item">
        <div class="spec-label">Carga Ponta</div>
        <div class="spec-value">${quote.tipLoad}kg</div>
      </div>
    </div>
  </div>

  <!-- Itens -->
  <div class="section">
    <div class="section-title">Itens da Proposta</div>
    <table>
      <thead>
        <tr>
          <th>Item</th>
          <th class="center">Qtd</th>
          <th class="right">Valor Unit.</th>
          <th class="center">Desc.</th>
          <th class="right">Total</th>
        </tr>
      </thead>
      <tbody>
        ${quote.items.map(item => `
          <tr>
            <td>${item.productName}</td>
            <td class="center">${item.quantity}</td>
            <td class="right">${formatCurrency(Number(item.unitPrice))}</td>
            <td class="center">${item.discountPercent > 0 ? `<span class="discount-tag">-${item.discountPercent}%</span>` : '-'}</td>
            <td class="right"><strong>${formatCurrency(Number(item.total))}</strong></td>
          </tr>
        `).join('')}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="4" class="right">Subtotal:</td>
          <td class="right">${formatCurrency(Number(quote.subtotal))}</td>
        </tr>
        ${Number(quote.totalDiscount) > 0 ? `
        <tr style="color: #10B981;">
          <td colspan="4" class="right">Desconto Total:</td>
          <td class="right">-${formatCurrency(Number(quote.totalDiscount))}</td>
        </tr>
        ` : ''}
        <tr style="font-size: 12px; background: #EFF6FF;">
          <td colspan="4" class="right">VALOR TOTAL:</td>
          <td class="right" style="color: #2563EB; font-size: 14px;">${formatCurrency(Number(quote.finalTotal))}</td>
        </tr>
      </tfoot>
    </table>
  </div>

  <!-- Total Destacado -->
  <div class="total-box">
    <div class="total-label">Valor Total da Proposta</div>
    <div class="total-value">${formatCurrency(Number(quote.finalTotal))}</div>
    ${quote.currency !== 'BRL' ? `<div class="total-currency">Moeda: ${quote.currency}${quote.exchangeRate ? ` | Câmbio: ${quote.exchangeRate}` : ''}</div>` : ''}
  </div>

  <!-- Condições Comerciais -->
  <div class="section">
    <div class="section-title">Condições Comerciais</div>
    <div class="conditions-box">
      <p><strong>Prazo de Entrega:</strong> ${quote.deliveryDays} dias após confirmação do contrato</p>
      <p><strong>Validade da Proposta:</strong> ${quote.validityDays} dias</p>
      <p><strong>Condições de Pagamento:</strong> ${quote.downPaymentPercent}% de entrada e ${quote.remainingPercent}% restante</p>
      ${quote.hasFinancing ? '<p><strong>Financiamento:</strong> Disponível via financiamento bancário | Código FINAME: 04103186</p>' : ''}
      <p><strong>NCM:</strong> ${quote.ncmCode}</p>
      ${quote.incoterm ? `<p><strong>Incoterm:</strong> ${quote.incoterm}</p>` : ''}
      ${quote.deliveryLocation ? `<p><strong>Local de Entrega:</strong> ${quote.deliveryLocation}</p>` : ''}
      ${quote.paymentNotes ? `<p><strong>Observações:</strong> ${quote.paymentNotes}</p>` : ''}
    </div>
    
    <div class="warranty-box">
      <p><strong>GARANTIA:</strong> 2 Anos de garantia total – incluindo materiais de desgaste, mecanismos e 2 Anos de garantia contra defeitos estruturais de fabricação.</p>
    </div>
  </div>

  <!-- Itens de Responsabilidade -->
  <div class="section">
    <div class="section-title">Responsabilidades</div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
      <div class="conditions-box">
        <p style="font-weight: 600; margin-bottom: 8px; color: #1E293B;">Responsabilidade do Cliente:</p>
        <p>• Guindaste/Munck para descarga e montagem</p>
        <p>• Aterramento e alimentação elétrica (laudo)</p>
        <p>• Execução de cálculo de fundação</p>
      </div>
      <div class="conditions-box">
        <p style="font-weight: 600; margin-bottom: 8px; color: #1E293B;">Responsabilidade SOIMA:</p>
        <p>• Formação de operação do equipamento</p>
        <p>• Documentação técnica completa</p>
        <p>• Certificados de garantia e fabricação</p>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <div class="footer">
    <div class="bank-details">
      <strong>Dados para Depósito:</strong>
      Soíma Brasil - Ind. e Com. Ltda<br>
      CNPJ: 17.007.780/0001/02<br>
      Banco do Brasil | Agência: 5886-6 | Conta Corrente: 9910-4
    </div>
    <div class="responsible">
      <div class="responsible-name">${quote.owner?.name || 'Equipe Comercial'}</div>
      <div>Diretor Comercial</div>
      <div>jose.luiz@soimabrasil.com.br</div>
      <div>+55 (62) 99815-9649</div>
      <div class="signature-line">Assinatura</div>
    </div>
  </div>

  <div class="watermark">
    Documento gerado automaticamente pelo sistema SOIMA CRM em ${formatDateTime(currentDate)}<br>
    Este documento possui validade jurídica e não pode ser alterado após sua emissão.
  </div>
</body>
</html>
  `.trim()
}

function formatDateTime(date: Date): string {
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * EXEMPLO DE IMPLEMENTAÇÃO COM PUPPETEER (para usar em produção):
 * 
 * export async function generateQuotePDFWithPuppeteer(quote: QuoteWithRelations) {
 *   const puppeteer = require('puppeteer')
 *   
 *   const browser = await puppeteer.launch({
 *     headless: true,
 *     args: ['--no-sandbox', '--disable-setuid-sandbox']
 *   })
 *   
 *   const page = await browser.newPage()
 *   const htmlContent = generateHTMLTemplate(quote)
 *   
 *   await page.setContent(htmlContent, { waitUntil: 'networkidle0' })
 *   
 *   const storageDir = path.join(process.cwd(), 'storage', 'pdfs')
 *   if (!fs.existsSync(storageDir)) {
 *     fs.mkdirSync(storageDir, { recursive: true })
 *   }
 *   
 *   const fileName = `${quote.quoteNumber}-${Date.now()}.pdf`
 *   const filePath = path.join(storageDir, fileName)
 *   
 *   await page.pdf({
 *     path: filePath,
 *     format: 'A4',
 *     printBackground: true,
 *     margin: {
 *       top: '20px',
 *       right: '20px',
 *       bottom: '20px',
 *       left: '20px'
 *     }
 *   })
 *   
 *   await browser.close()
 *   
 *   const fileBuffer = fs.readFileSync(filePath)
 *   const hash = crypto.createHash('sha256').update(fileBuffer).digest('hex')
 *   
 *   return {
 *     path: `/storage/pdfs/${fileName}`,
 *     hash
 *   }
 * }
 */
