"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { ChevronLeft, ChevronRight, Save, FileText } from "lucide-react"
import { StepClient } from "./wizard-steps/step-client"
import { StepEquipment } from "./wizard-steps/step-equipment"
import { StepSpecifications } from "./wizard-steps/step-specifications"
import { StepStructure } from "./wizard-steps/step-structure"
import { StepAccessories } from "./wizard-steps/step-accessories"
import { StepCommercial } from "./wizard-steps/step-commercial"
import { StepInternational } from "./wizard-steps/step-international"
import { StepReview } from "./wizard-steps/step-review"

interface Product {
  id: string
  name: string
  category: string
  basePrice: any
  priceStatus: string
}

interface Client {
  id: string
  name: string
  country: string
}

interface DiscountRule {
  id: string
  category: string | null
  maxDiscountPercent: any
}

interface Template {
  id: string
  commercialConditions: string
  warranty: string
  bankDetails: string
}

interface QuoteFormWizardProps {
  clients: Client[]
  products: Product[]
  discountRules: DiscountRule[]
  template: Template | null
  userId: string
  prefilledClientId?: string
  leadId?: string
}

export interface QuoteItem {
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  discountPercent: number
  discountValue: number
  total: number
}

export interface QuoteFormData {
  clientId: string
  leadId?: string
  craneModel: string
  boomLength: number
  towerHeight: number
  maxLoad: number
  tipLoad: number
  items: QuoteItem[]
  deliveryDays: number
  validityDays: number
  downPaymentPercent: number
  remainingPercent: number
  hasFinancing: boolean
  paymentNotes: string
  notes: string
  // Internacional
  isInternational: boolean
  currency: string
  exchangeRate?: number
  incoterm?: string
  deliveryLocation?: string
  ncmCode: string
  includesFreight: boolean
  freightValue?: number
  includesInsurance: boolean
  insuranceValue?: number
}

export function QuoteFormWizard({
  clients,
  products,
  discountRules,
  template,
  userId,
  prefilledClientId,
  leadId,
}: QuoteFormWizardProps) {
  const router = useRouter()
  const { toast } = useToast()

  const [currentStep, setCurrentStep] = useState(0)
  const [isSaving, setIsSaving] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(
    prefilledClientId ? clients.find(c => c.id === prefilledClientId) || null : null
  )

  const [formData, setFormData] = useState<QuoteFormData>({
    clientId: prefilledClientId || "",
    leadId: leadId,
    craneModel: "",
    boomLength: 0,
    towerHeight: 0,
    maxLoad: 0,
    tipLoad: 0,
    items: [],
    deliveryDays: 120,
    validityDays: 15,
    downPaymentPercent: 40,
    remainingPercent: 60,
    hasFinancing: true,
    paymentNotes: "",
    notes: "",
    isInternational: false,
    currency: "BRL",
    ncmCode: "84262000",
    includesFreight: false,
    includesInsurance: false,
  })

  // Atualizar isInternational quando cliente mudar
  const handleClientChange = (clientId: string) => {
    const client = clients.find(c => c.id === clientId)
    setSelectedClient(client || null)
    setFormData(prev => ({
      ...prev,
      clientId,
      isInternational: client?.country !== "Brasil",
      currency: client?.country !== "Brasil" ? "USD" : "BRL",
    }))
  }

  const steps = [
    { title: "Cliente", component: StepClient },
    { title: "Equipamento", component: StepEquipment },
    { title: "Especificações", component: StepSpecifications },
    { title: "Estrutura", component: StepStructure },
    { title: "Acessórios", component: StepAccessories },
    { title: "Condições", component: StepCommercial },
    ...(formData.isInternational ? [{ title: "Internacional", component: StepInternational }] : []),
    { title: "Revisão", component: StepReview },
  ]

  const CurrentStepComponent = steps[currentStep].component

  const canGoNext = () => {
    switch (currentStep) {
      case 0:
        return !!formData.clientId
      case 1:
        return !!formData.craneModel
      case 2:
        return formData.boomLength > 0 && formData.towerHeight > 0 && formData.maxLoad > 0 && formData.tipLoad > 0
      default:
        return true
    }
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const calculateTotals = () => {
    const subtotal = formData.items.reduce((acc, item) => acc + item.total, 0)
    const totalDiscount = formData.items.reduce((acc, item) => acc + item.discountValue * item.quantity, 0)
    const finalTotal = subtotal

    return { subtotal, totalDiscount, finalTotal }
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    try {
      const { subtotal, totalDiscount, finalTotal } = calculateTotals()

      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          ownerId: userId,
          status: 'DRAFT',
          subtotal,
          totalDiscount,
          finalTotal,
        }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.message || 'Erro ao salvar rascunho')
      }

      const quote = await res.json()

      toast({
        title: "Rascunho salvo",
        description: "O orçamento foi salvo como rascunho.",
      })

      router.push(`/orcamentos/${quote.id}`)
    } catch (error: any) {
      toast({
        title: "Erro ao salvar",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleFinalize = async () => {
    setIsSaving(true)
    try {
      const { subtotal, totalDiscount, finalTotal } = calculateTotals()

      // Criar orçamento
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          ownerId: userId,
          status: 'DRAFT',
          subtotal,
          totalDiscount,
          finalTotal,
        }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.message || 'Erro ao criar orçamento')
      }

      const quote = await res.json()

      // Finalizar e gerar PDF
      const finalizeRes = await fetch(`/api/quotes/${quote.id}/finalize`, {
        method: 'POST',
      })

      if (!finalizeRes.ok) {
        const error = await finalizeRes.json()
        throw new Error(error.message || 'Erro ao finalizar orçamento')
      }

      toast({
        title: "Orçamento finalizado!",
        description: "O PDF foi gerado e o orçamento foi travado.",
      })

      router.push(`/orcamentos/${quote.id}`)
    } catch (error: any) {
      toast({
        title: "Erro ao finalizar",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Stepper */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  index === currentStep
                    ? "bg-primary text-primary-foreground"
                    : index < currentStep
                    ? "bg-primary/20 text-primary"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {index + 1}
              </div>
              <span className="text-xs mt-1 text-center hidden md:block">
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 ${
                  index < currentStep ? "bg-primary" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Conteúdo da etapa */}
      <div className="min-h-[400px]">
        <CurrentStepComponent
          formData={formData}
          setFormData={setFormData}
          clients={clients}
          products={products}
          discountRules={discountRules}
          selectedClient={selectedClient}
          onClientChange={handleClientChange}
        />
      </div>

      {/* Navegação */}
      <div className="flex items-center justify-between pt-6 border-t">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0 || isSaving}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Voltar
        </Button>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleSaveDraft}
            disabled={isSaving || !formData.clientId}
          >
            <Save className="w-4 h-4 mr-2" />
            Salvar Rascunho
          </Button>

          {currentStep < steps.length - 1 ? (
            <Button onClick={handleNext} disabled={!canGoNext() || isSaving}>
              Próximo
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleFinalize} disabled={isSaving || formData.items.length === 0}>
              <FileText className="w-4 h-4 mr-2" />
              {isSaving ? "Finalizando..." : "Finalizar e Gerar PDF"}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
