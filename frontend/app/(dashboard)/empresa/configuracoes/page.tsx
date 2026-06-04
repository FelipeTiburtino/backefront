'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { EmpresaHeader } from '@/components/empresa/sidebar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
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
import { Building2, Bell, Lock, Trash2, Save, Eye, EyeOff, Pencil } from 'lucide-react'

export default function ConfiguracoesPage() {
  const { user, company, updateCompany, logout } = useAuth()
  const router = useRouter()
  
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(company)
  
  const [notifications, setNotifications] = useState({
    newMatches: true,
    messages: true,
    candidateAlerts: true,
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

  const handleSaveProfile = () => {
    if (editData) {
      updateCompany(editData)
      setIsEditing(false)
    }
  }

  const handleCancelEdit = () => {
    setEditData(company)
    setIsEditing(false)
  }

  const handleSaveNotifications = () => {
    localStorage.setItem('talentmatch_company_notifications', JSON.stringify(notifications))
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
    
    setPasswordSuccess(true)
    setPasswordData({ current: '', new: '', confirm: '' })
  }

  const handleDeleteAccount = () => {
    logout()
    router.push('/')
  }

  const displayData = isEditing ? editData : company

  return (
    <div className="min-h-screen bg-background">
      <EmpresaHeader title="Configuracoes" />
      
      <main className="p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Company Profile */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Perfil da Empresa
                </CardTitle>
                <CardDescription>Informacoes publicas da sua empresa</CardDescription>
              </div>
              {!isEditing && (
                <Button onClick={() => { setEditData(company); setIsEditing(true) }}>
                  <Pencil className="h-4 w-4 mr-2" />
                  Editar
                </Button>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo */}
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={displayData?.logo} />
                  <AvatarFallback>
                    <Building2 className="h-10 w-10" />
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <Button variant="outline" size="sm">
                    <Pencil className="h-4 w-4 mr-2" />
                    Alterar Logo
                  </Button>
                )}
              </div>

              {/* Fields */}
              <div className="grid gap-4">
                <div>
                  <Label>Nome da Empresa</Label>
                  {isEditing ? (
                    <Input 
                      value={editData?.name || ''} 
                      onChange={(e) => setEditData(prev => prev ? {...prev, name: e.target.value} : null)}
                    />
                  ) : (
                    <p className="text-foreground mt-1">{displayData?.name || '-'}</p>
                  )}
                </div>
                
                <div>
                  <Label>Descricao</Label>
                  {isEditing ? (
                    <Textarea 
                      value={editData?.description || ''} 
                      onChange={(e) => setEditData(prev => prev ? {...prev, description: e.target.value} : null)}
                      rows={3}
                    />
                  ) : (
                    <p className="text-muted-foreground mt-1">{displayData?.description || '-'}</p>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Setor</Label>
                    {isEditing ? (
                      <Input 
                        value={editData?.industry || ''} 
                        onChange={(e) => setEditData(prev => prev ? {...prev, industry: e.target.value} : null)}
                      />
                    ) : (
                      <p className="text-foreground mt-1">{displayData?.industry || '-'}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label>Tamanho</Label>
                    {isEditing ? (
                      <Select 
                        value={editData?.size} 
                        onValueChange={(v) => setEditData(prev => prev ? {...prev, size: v as typeof prev.size} : null)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-10">1-10 funcionarios</SelectItem>
                          <SelectItem value="11-50">11-50 funcionarios</SelectItem>
                          <SelectItem value="51-200">51-200 funcionarios</SelectItem>
                          <SelectItem value="201-500">201-500 funcionarios</SelectItem>
                          <SelectItem value="500+">500+ funcionarios</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="text-foreground mt-1">{displayData?.size || '-'} funcionarios</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <Label>Localizacao</Label>
                  {isEditing ? (
                    <Input 
                      value={editData?.location || ''} 
                      onChange={(e) => setEditData(prev => prev ? {...prev, location: e.target.value} : null)}
                    />
                  ) : (
                    <p className="text-foreground mt-1">{displayData?.location || '-'}</p>
                  )}
                </div>
                
                <div>
                  <Label>Website</Label>
                  {isEditing ? (
                    <Input 
                      value={editData?.website || ''} 
                      onChange={(e) => setEditData(prev => prev ? {...prev, website: e.target.value} : null)}
                      placeholder="https://"
                    />
                  ) : (
                    <p className="text-foreground mt-1">{displayData?.website || '-'}</p>
                  )}
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={handleCancelEdit}>Cancelar</Button>
                  <Button onClick={handleSaveProfile}>
                    <Save className="h-4 w-4 mr-2" />
                    Salvar
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Account Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Conta
              </CardTitle>
              <CardDescription>Informacoes de acesso</CardDescription>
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
                    <><EyeOff className="h-4 w-4 mr-2" /> Ocultar</>
                  ) : (
                    <><Eye className="h-4 w-4 mr-2" /> Mostrar</>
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
                  <Label>Alertas de Candidatos</Label>
                  <p className="text-sm text-muted-foreground">
                    Receba alertas sobre novos candidatos que combinam com suas vagas
                  </p>
                </div>
                <Switch 
                  checked={notifications.candidateAlerts}
                  onCheckedChange={(checked) => setNotifications({...notifications, candidateAlerts: checked})}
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
                      Esta acao nao pode ser desfeita. Isso ira excluir permanentemente sua empresa,
                      todas as vagas e remover todos os seus dados de nossos servidores.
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
