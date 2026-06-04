'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'
import { Building2, User } from 'lucide-react'

export default function CadastroPage() {
  const router = useRouter()
  const { register, isLoading } = useAuth()
  const [step, setStep] = useState<'type' | 'form'>('type')
  const [userType, setUserType] = useState<'company' | 'candidate' | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  const handleTypeSelect = (type: 'company' | 'candidate') => {
    setUserType(type)
    setStep('form')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!name || !email || !password || !confirmPassword) {
      setError('Por favor, preencha todos os campos.')
      return
    }
    
    if (password !== confirmPassword) {
      setError('As senhas nao coincidem.')
      return
    }
    
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.')
      return
    }
    
    if (!userType) {
      setError('Por favor, selecione o tipo de conta.')
      return
    }
    
    const result = await register({
      email,
      password,
      name,
      type: userType,
    })
    
    if (result.success) {
      router.push(userType === 'company' ? '/empresa/swipe' : '/candidato/feed')
    } else {
      setError(result.error || 'Erro ao criar conta.')
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <Card className="w-full max-w-md relative">
        <CardHeader className="text-center">
          <Link href="/" className="flex items-center justify-center gap-2 mb-4">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">T</span>
            </div>
          </Link>
          <CardTitle className="text-2xl">
            {step === 'type' ? 'Escolha seu perfil' : 'Criar conta'}
          </CardTitle>
          <CardDescription>
            {step === 'type' 
              ? 'Voce e uma empresa procurando talentos ou um profissional em busca de oportunidades?' 
              : `Cadastre-se como ${userType === 'company' ? 'Empresa' : 'Candidato'}`
            }
          </CardDescription>
        </CardHeader>
        
        {step === 'type' ? (
          <CardContent className="space-y-4">
            <button
              onClick={() => handleTypeSelect('company')}
              className="w-full p-6 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all text-left group"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Sou Empresa</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Quero contratar talentos incriveis para minha equipe
                  </p>
                </div>
              </div>
            </button>
            
            <button
              onClick={() => handleTypeSelect('candidate')}
              className="w-full p-6 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all text-left group"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Sou Candidato</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Estou em busca de novas oportunidades de carreira
                  </p>
                </div>
              </div>
            </button>
            
            <CardFooter className="flex justify-center pt-4 px-0">
              <p className="text-sm text-muted-foreground">
                Ja tem uma conta?{' '}
                <Link href="/login" className="text-primary hover:underline">
                  Entrar
                </Link>
              </p>
            </CardFooter>
          </CardContent>
        ) : (
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                  {error}
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="name">
                  {userType === 'company' ? 'Nome da empresa' : 'Nome completo'}
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={userType === 'company' ? 'Sua Empresa Ltda' : 'Joao Silva'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmar senha</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="********"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </CardContent>
            
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Spinner className="mr-2" /> : null}
                Criar conta
              </Button>
              
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => {
                  setStep('type')
                  setUserType(null)
                }}
                disabled={isLoading}
              >
                Voltar
              </Button>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  )
}
