'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { CandidatoHeader } from '@/components/candidato/sidebar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Code, 
  MapPin,
  DollarSign,
  Plus,
  Pencil,
  Trash2,
  Save,
  X
} from 'lucide-react'
import { Experience, Education } from '@/lib/mock-data'

export default function PerfilPage() {
  const { candidate, updateCandidate } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(candidate)
  const [newSkill, setNewSkill] = useState('')
  const [showExpDialog, setShowExpDialog] = useState(false)
  const [showEduDialog, setShowEduDialog] = useState(false)
  const [editingExp, setEditingExp] = useState<Experience | null>(null)
  const [editingEdu, setEditingEdu] = useState<Education | null>(null)

  if (!candidate) {
    return (
      <div className="min-h-screen bg-background">
        <CandidatoHeader title="Meu Perfil" />
        <main className="p-6 flex items-center justify-center">
          <p className="text-muted-foreground">Carregando...</p>
        </main>
      </div>
    )
  }

  const handleSave = () => {
    if (editData) {
      updateCandidate(editData)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditData(candidate)
    setIsEditing(false)
  }

  const addSkill = () => {
    if (newSkill.trim() && editData && !editData.skills.includes(newSkill.trim())) {
      setEditData({ ...editData, skills: [...editData.skills, newSkill.trim()] })
      setNewSkill('')
    }
  }

  const removeSkill = (skill: string) => {
    if (editData) {
      setEditData({ ...editData, skills: editData.skills.filter(s => s !== skill) })
    }
  }

  const saveExperience = (exp: Experience) => {
    if (!editData) return
    if (editingExp) {
      setEditData({
        ...editData,
        experience: editData.experience.map(e => e.id === exp.id ? exp : e)
      })
    } else {
      setEditData({
        ...editData,
        experience: [...editData.experience, { ...exp, id: `exp_${Date.now()}` }]
      })
    }
    setShowExpDialog(false)
    setEditingExp(null)
  }

  const deleteExperience = (id: string) => {
    if (editData) {
      setEditData({
        ...editData,
        experience: editData.experience.filter(e => e.id !== id)
      })
    }
  }

  const saveEducation = (edu: Education) => {
    if (!editData) return
    if (editingEdu) {
      setEditData({
        ...editData,
        education: editData.education.map(e => e.id === edu.id ? edu : e)
      })
    } else {
      setEditData({
        ...editData,
        education: [...editData.education, { ...edu, id: `edu_${Date.now()}` }]
      })
    }
    setShowEduDialog(false)
    setEditingEdu(null)
  }

  const deleteEducation = (id: string) => {
    if (editData) {
      setEditData({
        ...editData,
        education: editData.education.filter(e => e.id !== id)
      })
    }
  }

  const displayData = isEditing ? editData : candidate

  return (
    <div className="min-h-screen bg-background">
      <CandidatoHeader title="Meu Perfil" />
      
      <main className="p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header Actions */}
          <div className="flex justify-end gap-2">
            {isEditing ? (
              <>
                <Button variant="outline" onClick={handleCancel}>
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </Button>
                <Button onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar
                </Button>
              </>
            ) : (
              <Button onClick={() => { setEditData(candidate); setIsEditing(true) }}>
                <Pencil className="h-4 w-4 mr-2" />
                Editar Perfil
              </Button>
            )}
          </div>

          {/* Profile Header Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={displayData?.avatar} />
                    <AvatarFallback>
                      <User className="h-12 w-12" />
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                
                <div className="flex-1 space-y-4">
                  {isEditing ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Nome</Label>
                        <Input 
                          value={editData?.name || ''} 
                          onChange={(e) => setEditData(prev => prev ? {...prev, name: e.target.value} : null)}
                        />
                      </div>
                      <div>
                        <Label>Titulo Profissional</Label>
                        <Input 
                          value={editData?.title || ''} 
                          onChange={(e) => setEditData(prev => prev ? {...prev, title: e.target.value} : null)}
                          placeholder="Ex: Desenvolvedor Full Stack"
                        />
                      </div>
                      <div>
                        <Label>Localizacao</Label>
                        <Input 
                          value={editData?.location || ''} 
                          onChange={(e) => setEditData(prev => prev ? {...prev, location: e.target.value} : null)}
                          placeholder="Ex: Sao Paulo, SP"
                        />
                      </div>
                      <div>
                        <Label>Disponibilidade</Label>
                        <Select 
                          value={editData?.availability} 
                          onValueChange={(v) => setEditData(prev => prev ? {...prev, availability: v as typeof prev.availability} : null)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="immediately">Imediatamente</SelectItem>
                            <SelectItem value="2-weeks">Em 2 semanas</SelectItem>
                            <SelectItem value="1-month">Em 1 mes</SelectItem>
                            <SelectItem value="2-months">Em 2 meses</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="md:col-span-2">
                        <Label>Bio</Label>
                        <Textarea 
                          value={editData?.bio || ''} 
                          onChange={(e) => setEditData(prev => prev ? {...prev, bio: e.target.value} : null)}
                          placeholder="Conte um pouco sobre voce..."
                          rows={3}
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <h2 className="text-2xl font-bold text-foreground">{displayData?.name}</h2>
                        <p className="text-lg text-primary font-medium">{displayData?.title || 'Adicione seu titulo'}</p>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        {displayData?.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {displayData.location}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {displayData?.availability === 'immediately' && 'Disponivel imediatamente'}
                          {displayData?.availability === '2-weeks' && 'Disponivel em 2 semanas'}
                          {displayData?.availability === '1-month' && 'Disponivel em 1 mes'}
                          {displayData?.availability === '2-months' && 'Disponivel em 2 meses'}
                        </span>
                      </div>
                      {displayData?.bio && (
                        <p className="text-muted-foreground">{displayData.bio}</p>
                      )}
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="experience" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="experience" className="gap-2">
                <Briefcase className="h-4 w-4" />
                <span className="hidden sm:inline">Experiencia</span>
              </TabsTrigger>
              <TabsTrigger value="education" className="gap-2">
                <GraduationCap className="h-4 w-4" />
                <span className="hidden sm:inline">Formacao</span>
              </TabsTrigger>
              <TabsTrigger value="skills" className="gap-2">
                <Code className="h-4 w-4" />
                <span className="hidden sm:inline">Habilidades</span>
              </TabsTrigger>
              <TabsTrigger value="preferences" className="gap-2">
                <DollarSign className="h-4 w-4" />
                <span className="hidden sm:inline">Preferencias</span>
              </TabsTrigger>
            </TabsList>

            {/* Experience Tab */}
            <TabsContent value="experience">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Experiencia Profissional</CardTitle>
                    <CardDescription>Suas experiencias de trabalho anteriores</CardDescription>
                  </div>
                  {isEditing && (
                    <Dialog open={showExpDialog} onOpenChange={setShowExpDialog}>
                      <DialogTrigger asChild>
                        <Button size="sm" onClick={() => setEditingExp(null)}>
                          <Plus className="h-4 w-4 mr-2" />
                          Adicionar
                        </Button>
                      </DialogTrigger>
                      <ExperienceDialog 
                        experience={editingExp} 
                        onSave={saveExperience}
                        onClose={() => { setShowExpDialog(false); setEditingExp(null) }}
                      />
                    </Dialog>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  {displayData?.experience.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      Nenhuma experiencia adicionada ainda.
                    </p>
                  ) : (
                    displayData?.experience.map((exp) => (
                      <div key={exp.id} className="border border-border rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-foreground">{exp.title}</h4>
                            <p className="text-primary">{exp.company}</p>
                            <p className="text-sm text-muted-foreground">
                              {exp.startDate} - {exp.current ? 'Atual' : exp.endDate}
                            </p>
                            {exp.description && (
                              <p className="mt-2 text-sm text-muted-foreground">{exp.description}</p>
                            )}
                          </div>
                          {isEditing && (
                            <div className="flex gap-2">
                              <Button 
                                size="icon" 
                                variant="ghost"
                                onClick={() => { setEditingExp(exp); setShowExpDialog(true) }}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button 
                                size="icon" 
                                variant="ghost"
                                className="text-destructive"
                                onClick={() => deleteExperience(exp.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Education Tab */}
            <TabsContent value="education">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Formacao Academica</CardTitle>
                    <CardDescription>Sua formacao educacional</CardDescription>
                  </div>
                  {isEditing && (
                    <Dialog open={showEduDialog} onOpenChange={setShowEduDialog}>
                      <DialogTrigger asChild>
                        <Button size="sm" onClick={() => setEditingEdu(null)}>
                          <Plus className="h-4 w-4 mr-2" />
                          Adicionar
                        </Button>
                      </DialogTrigger>
                      <EducationDialog 
                        education={editingEdu} 
                        onSave={saveEducation}
                        onClose={() => { setShowEduDialog(false); setEditingEdu(null) }}
                      />
                    </Dialog>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  {displayData?.education.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      Nenhuma formacao adicionada ainda.
                    </p>
                  ) : (
                    displayData?.education.map((edu) => (
                      <div key={edu.id} className="border border-border rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-semibold text-foreground">{edu.degree} em {edu.field}</h4>
                            <p className="text-primary">{edu.institution}</p>
                            <p className="text-sm text-muted-foreground">
                              {edu.startDate} - {edu.endDate || 'Atual'}
                            </p>
                          </div>
                          {isEditing && (
                            <div className="flex gap-2">
                              <Button 
                                size="icon" 
                                variant="ghost"
                                onClick={() => { setEditingEdu(edu); setShowEduDialog(true) }}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button 
                                size="icon" 
                                variant="ghost"
                                className="text-destructive"
                                onClick={() => deleteEducation(edu.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Skills Tab */}
            <TabsContent value="skills">
              <Card>
                <CardHeader>
                  <CardTitle>Habilidades</CardTitle>
                  <CardDescription>Suas competencias tecnicas e interpessoais</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {displayData?.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                        {skill}
                        {isEditing && (
                          <button 
                            onClick={() => removeSkill(skill)}
                            className="ml-2 hover:text-destructive"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </Badge>
                    ))}
                  </div>
                  {isEditing && (
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Adicionar habilidade..."
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                      />
                      <Button onClick={addSkill}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Preferences Tab */}
            <TabsContent value="preferences">
              <Card>
                <CardHeader>
                  <CardTitle>Preferencias de Trabalho</CardTitle>
                  <CardDescription>Configure suas preferencias de busca</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Salario Minimo (R$)</Label>
                      <Input 
                        type="number"
                        value={displayData?.salary?.min || ''}
                        onChange={(e) => isEditing && setEditData(prev => prev ? {
                          ...prev, 
                          salary: { ...(prev.salary || { currency: 'BRL', max: 0 }), min: Number(e.target.value) }
                        } : null)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label>Salario Maximo (R$)</Label>
                      <Input 
                        type="number"
                        value={displayData?.salary?.max || ''}
                        onChange={(e) => isEditing && setEditData(prev => prev ? {
                          ...prev, 
                          salary: { ...(prev.salary || { currency: 'BRL', min: 0 }), max: Number(e.target.value) }
                        } : null)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Trabalho Remoto</Label>
                        <p className="text-sm text-muted-foreground">Aceito trabalhar remotamente</p>
                      </div>
                      <Switch 
                        checked={displayData?.remote}
                        onCheckedChange={(checked) => isEditing && setEditData(prev => prev ? {...prev, remote: checked} : null)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Disposto a Mudar</Label>
                        <p className="text-sm text-muted-foreground">Aceito mudar de cidade/estado</p>
                      </div>
                      <Switch 
                        checked={displayData?.relocate}
                        onCheckedChange={(checked) => isEditing && setEditData(prev => prev ? {...prev, relocate: checked} : null)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

function ExperienceDialog({ 
  experience, 
  onSave, 
  onClose 
}: { 
  experience: Experience | null
  onSave: (exp: Experience) => void
  onClose: () => void
}) {
  const [data, setData] = useState<Partial<Experience>>(experience || {
    company: '',
    title: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  })

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{experience ? 'Editar' : 'Adicionar'} Experiencia</DialogTitle>
      </DialogHeader>
      <div className="space-y-4">
        <div>
          <Label>Empresa</Label>
          <Input 
            value={data.company || ''} 
            onChange={(e) => setData({...data, company: e.target.value})}
          />
        </div>
        <div>
          <Label>Cargo</Label>
          <Input 
            value={data.title || ''} 
            onChange={(e) => setData({...data, title: e.target.value})}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Data Inicio</Label>
            <Input 
              type="month"
              value={data.startDate || ''} 
              onChange={(e) => setData({...data, startDate: e.target.value})}
            />
          </div>
          <div>
            <Label>Data Fim</Label>
            <Input 
              type="month"
              value={data.endDate || ''} 
              onChange={(e) => setData({...data, endDate: e.target.value})}
              disabled={data.current}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Switch 
            checked={data.current}
            onCheckedChange={(checked) => setData({...data, current: checked, endDate: checked ? '' : data.endDate})}
          />
          <Label>Trabalho atual</Label>
        </div>
        <div>
          <Label>Descricao</Label>
          <Textarea 
            value={data.description || ''} 
            onChange={(e) => setData({...data, description: e.target.value})}
            rows={3}
          />
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>Cancelar</Button>
        <Button onClick={() => onSave({...data, id: experience?.id || ''} as Experience)}>
          Salvar
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

function EducationDialog({ 
  education, 
  onSave, 
  onClose 
}: { 
  education: Education | null
  onSave: (edu: Education) => void
  onClose: () => void
}) {
  const [data, setData] = useState<Partial<Education>>(education || {
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: ''
  })

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{education ? 'Editar' : 'Adicionar'} Formacao</DialogTitle>
      </DialogHeader>
      <div className="space-y-4">
        <div>
          <Label>Instituicao</Label>
          <Input 
            value={data.institution || ''} 
            onChange={(e) => setData({...data, institution: e.target.value})}
          />
        </div>
        <div>
          <Label>Grau</Label>
          <Select 
            value={data.degree} 
            onValueChange={(v) => setData({...data, degree: v})}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Tecnico">Tecnico</SelectItem>
              <SelectItem value="Bacharelado">Bacharelado</SelectItem>
              <SelectItem value="Licenciatura">Licenciatura</SelectItem>
              <SelectItem value="Tecnólogo">Tecnologo</SelectItem>
              <SelectItem value="Especializacao">Especializacao</SelectItem>
              <SelectItem value="MBA">MBA</SelectItem>
              <SelectItem value="Mestrado">Mestrado</SelectItem>
              <SelectItem value="Doutorado">Doutorado</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Area</Label>
          <Input 
            value={data.field || ''} 
            onChange={(e) => setData({...data, field: e.target.value})}
            placeholder="Ex: Ciencia da Computacao"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Ano Inicio</Label>
            <Input 
              type="number"
              value={data.startDate || ''} 
              onChange={(e) => setData({...data, startDate: e.target.value})}
              placeholder="2020"
            />
          </div>
          <div>
            <Label>Ano Conclusao</Label>
            <Input 
              type="number"
              value={data.endDate || ''} 
              onChange={(e) => setData({...data, endDate: e.target.value})}
              placeholder="2024"
            />
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>Cancelar</Button>
        <Button onClick={() => onSave({...data, id: education?.id || ''} as Education)}>
          Salvar
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}
