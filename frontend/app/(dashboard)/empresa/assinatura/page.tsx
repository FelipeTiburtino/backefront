'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { EmpresaHeader } from '@/components/empresa/sidebar'
import { subscriptionPlans } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Check, Crown, Sparkles, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function AssinaturaPage() {
  const { company, updateCompany } = useAuth()
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [showConfirm, setShowConfirm] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const currentPlan = company?.plan || 'free'

  const handleSelectPlan = (planId: string) => {
    if (planId === currentPlan) return
    setSelectedPlan(planId)
    setShowConfirm(true)
  }

  const handleConfirmChange = () => {
    if (selectedPlan) {
      updateCompany({ plan: selectedPlan as 'free' | 'pro' | 'business' })
      setShowConfirm(false)
      setShowSuccess(true)
    }
  }

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'business':
        return <Crown className="h-6 w-6" />
      case 'pro':
        return <Sparkles className="h-6 w-6" />
      default:
        return <Building2 className="h-6 w-6" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <EmpresaHeader title="Assinatura" />
      
      <main className="p-6">
        <div className="max-w-5xl mx-auto">
          {/* Current Plan Banner */}
          <Card className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="py-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                    {getPlanIcon(currentPlan)}
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Seu plano atual</p>
                    <h2 className="text-2xl font-bold text-foreground capitalize">{currentPlan}</h2>
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-sm text-muted-foreground">Swipes restantes este mes</p>
                  <p className="text-3xl font-bold text-primary">{company?.swipesRemaining || 0}</p>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-sm text-muted-foreground">Matches este mes</p>
                  <p className="text-3xl font-bold text-accent">{company?.matchesThisMonth || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subscriptionPlans.map((plan) => (
              <Card 
                key={plan.id}
                className={cn(
                  "relative transition-all",
                  plan.recommended && "border-primary shadow-lg scale-105 md:scale-110 z-10",
                  currentPlan === plan.id && "ring-2 ring-primary"
                )}
              >
                {plan.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">
                      Recomendado
                    </Badge>
                  </div>
                )}
                
                {currentPlan === plan.id && (
                  <div className="absolute -top-3 right-4">
                    <Badge variant="secondary">
                      Plano Atual
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-2">
                  <div className={cn(
                    "mx-auto h-12 w-12 rounded-full flex items-center justify-center mb-2",
                    plan.id === 'business' && "bg-accent/20 text-accent",
                    plan.id === 'pro' && "bg-primary/20 text-primary",
                    plan.id === 'free' && "bg-muted text-muted-foreground"
                  )}>
                    {getPlanIcon(plan.id)}
                  </div>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>
                    <span className="text-3xl font-bold text-foreground">
                      {plan.price === 0 ? 'Gratis' : `R$${plan.price}`}
                    </span>
                    {plan.price > 0 && <span className="text-muted-foreground">/{plan.period}</span>}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.limitations.length > 0 && (
                    <div className="pt-2 border-t border-border">
                      {plan.limitations.map((limitation, i) => (
                        <div key={i} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-sm">-</span>
                          <span className="text-sm">{limitation}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
                
                <CardFooter>
                  <Button 
                    className="w-full" 
                    variant={currentPlan === plan.id ? "secondary" : plan.recommended ? "default" : "outline"}
                    disabled={currentPlan === plan.id}
                    onClick={() => handleSelectPlan(plan.id)}
                  >
                    {currentPlan === plan.id 
                      ? 'Plano Atual' 
                      : currentPlan === 'business' 
                        ? 'Fazer Downgrade'
                        : plan.id === 'free'
                          ? 'Mudar para Free'
                          : 'Fazer Upgrade'
                    }
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* FAQ / Info */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Perguntas Frequentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-foreground">Como funciona a cobranca?</h4>
                <p className="text-sm text-muted-foreground">
                  A cobranca e mensal e automatica. Voce pode cancelar a qualquer momento.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">Posso mudar de plano a qualquer momento?</h4>
                <p className="text-sm text-muted-foreground">
                  Sim! Upgrades sao aplicados imediatamente. Downgrades entram em vigor no proximo ciclo de cobranca.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">O que acontece se eu atingir o limite de swipes?</h4>
                <p className="text-sm text-muted-foreground">
                  Voce pode aguardar o proximo ciclo mensal ou fazer upgrade para um plano com mais swipes.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-foreground">Posso cancelar a qualquer momento?</h4>
                <p className="text-sm text-muted-foreground">
                  Sim, sem multas ou taxas. Seu acesso continua ate o fim do periodo pago.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Mudanca de Plano</DialogTitle>
            <DialogDescription>
              Voce esta prestes a mudar do plano <strong className="capitalize">{currentPlan}</strong> para o plano <strong className="capitalize">{selectedPlan}</strong>.
              {selectedPlan && subscriptionPlans.find(p => p.id === selectedPlan)?.price === 0 
                ? ' Seu acesso premium sera encerrado imediatamente.'
                : ' A cobranca sera processada agora.'
              }
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirm(false)}>Cancelar</Button>
            <Button onClick={handleConfirmChange}>Confirmar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="text-center">
          <DialogHeader>
            <DialogTitle className="text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-accent" />
              </div>
              Plano Atualizado!
            </DialogTitle>
            <DialogDescription className="text-center">
              Seu plano foi alterado com sucesso. As novas funcionalidades ja estao disponiveis.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button onClick={() => setShowSuccess(false)}>Entendido</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
