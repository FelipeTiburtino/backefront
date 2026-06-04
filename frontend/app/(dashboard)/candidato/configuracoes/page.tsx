'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { CandidatoHeader } from '@/components/candidato/sidebar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Bell, Lock, Trash2, Save, Eye, EyeOff } from 'lucide-react'

export default function ConfiguracoesPage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  
  const [notifications, setNotifications] = useState({
    newMatches: true,
    messages: true,
    jobAlerts: true,
    marketing: false,
  })
  
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: '',
  })
  const [showPasswords, setShowPasswords] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [passwordSuccess, setPasswordSuccess] = useState(false)

  const handleSaveNotifications = () => {
    // Save to localStorage for demo
    localStorage.setItem('talentmatch_notifications', JSON.stringify(notifications))
  }

  const handleChangePassword = () => {
    setPasswordError('')
    setPasswordSuccess(false)
    
    if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
      setPasswordError('Preencha todos os campos')
      return
    }
    
    if (passwordData.new.length < 6) {
      setPasswordError('A nova senha deve ter pelo menos 6 caracteres')
      return
    }
    
    if (passwordData.new !== passwordData.confirm) {
      setPasswordError('As senhas nao coincidem')
      return
    }
    
    // Demo: just show success
    setPasswordSuccess(true)
    setPasswordData({ current: '', new: '', confirm: '' })
  }

  const handleDeleteAccount = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-background">
      <CandidatoHeader title="Configuracoes" />
      
      <main className="p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Account Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Informacoes da Conta
              </CardTitle>
              <CardDescription>Seus dados de acesso</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Email</Label>
                <Input value={user?.email || ''} disabled />
                <p className="text-xs text-muted-foreground mt-1">
                  O email nao pode ser alterado
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Change Password */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Alterar Senha
              </CardTitle>
              <CardDescription>Atualize sua senha de acesso</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-end">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowPasswords(!showPasswords)}
                >
                  {showPasswords ? (
                    <><EyeOff className="h-4 w-4 mr-2" /> Ocultar senhas</>
                  ) : (
                    <><Eye className="h-4 w-4 mr-2" /> Mostrar senhas</>
                  )}
                </Button>
              </div>
              
              <div>
                <Label>Senha Atual</Label>
                <Input 
                  type={showPasswords ? 'text' : 'password'}
                  value={passwordData.current}
                  onChange={(e) => setPasswordData({...passwordData, current: e.target.value})}
                />
              </div>
              
              <div>
                <Label>Nova Senha</Label>
                <Input 
                  type={showPasswords ? 'text' : 'password'}
                  value={passwordData.new}
                  onChange={(e) => setPasswordData({...passwordData, new: e.target.value})}
                />
              </div>
              
              <div>
                <Label>Confirmar Nova Senha</Label>
                <Input 
                  type={showPasswords ? 'text' : 'password'}
                  value={passwordData.confirm}
                  onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})}
                />
              </div>
              
              {passwordError && (
                <p className="text-sm text-destructive">{passwordError}</p>
              )}
              
              {passwordSuccess && (
                <p className="text-sm text-accent">Senha alterada com sucesso!</p>
              )}
              
              <Button onClick={handleChangePassword}>
                <Save className="h-4 w-4 mr-2" />
                Alterar Senha
              </Button>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notificacoes
              </CardTitle>
              <CardDescription>Gerencie suas preferencias de notificacao</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Novos Matches</Label>
                  <p className="text-sm text-muted-foreground">
                    Receba notificacoes quando houver um novo match
                  </p>
                </div>
                <Switch 
                  checked={notifications.newMatches}
                  onCheckedChange={(checked) => setNotifications({...notifications, newMatches: checked})}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Mensagens</Label>
                  <p className="text-sm text-muted-foreground">
                    Receba notificacoes de novas mensagens
                  </p>
                </div>
                <Switch 
                  checked={notifications.messages}
                  onCheckedChange={(checked) => setNotifications({...notifications, messages: checked})}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Alertas de Vagas</Label>
                  <p className="text-sm text-muted-foreground">
                    Receba alertas sobre novas vagas que combinam com seu perfil
                  </p>
                </div>
                <Switch 
                  checked={notifications.jobAlerts}
                  onCheckedChange={(checked) => setNotifications({...notifications, jobAlerts: checked})}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Marketing</Label>
                  <p className="text-sm text-muted-foreground">
                    Receba dicas e novidades do TalentMatch
                  </p>
                </div>
                <Switch 
                  checked={notifications.marketing}
                  onCheckedChange={(checked) => setNotifications({...notifications, marketing: checked})}
                />
              </div>
              
              <Button onClick={handleSaveNotifications} className="mt-4">
                <Save className="h-4 w-4 mr-2" />
                Salvar Preferencias
              </Button>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <Trash2 className="h-5 w-5" />
                Zona de Perigo
              </CardTitle>
              <CardDescription>Acoes irreversiveis</CardDescription>
            </CardHeader>
            <CardContent>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Excluir Conta
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta acao nao pode ser desfeita. Isso ira excluir permanentemente sua conta
                      e remover todos os seus dados de nossos servidores.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDeleteAccount} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                      Excluir Conta
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
