'use client'

import { useState } from 'react'
import { EmpresaHeader } from '@/components/empresa/sidebar'
import { mockJobs, Job } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Plus, Pencil, Trash2, MapPin, DollarSign, Clock, Users, Eye } from 'lucide-react'

export default function VagasPage() {
  const [jobs, setJobs] = useState<Job[]>(mockJobs.filter(j => j.companyId === 'comp1'))
  const [showNewJobDialog, setShowNewJobDialog] = useState(false)
  const [editingJob, setEditingJob] = useState<Job | null>(null)

  const handleDeleteJob = (jobId: string) => {
    setJobs(jobs.filter(j => j.id !== jobId))
  }

  const handleToggleActive = (jobId: string) => {
    setJobs(jobs.map(j => j.id === jobId ? { ...j, active: !j.active } : j))
  }

  return (
    <div className="min-h-screen bg-background">
      <EmpresaHeader title="Minhas Vagas" />
      
      <main className="p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header with action */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-muted-foreground">
                Gerencie suas vagas abertas e acompanhe o desempenho
              </p>
            </div>
            <Dialog open={showNewJobDialog} onOpenChange={setShowNewJobDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Nova Vaga
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Criar Nova Vaga</DialogTitle>
                  <DialogDescription>
                    Preencha as informacoes da vaga para comecar a receber candidatos.
                  </DialogDescription>
                </DialogHeader>
                <JobForm onClose={() => setShowNewJobDialog(false)} />
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{jobs.length}</p>
                    <p className="text-sm text-muted-foreground">Total de vagas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{jobs.filter(j => j.active).length}</p>
                    <p className="text-sm text-muted-foreground">Vagas ativas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">156</p>
                    <p className="text-sm text-muted-foreground">Visualizacoes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">24</p>
                    <p className="text-sm text-muted-foreground">Candidaturas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Jobs list */}
          <div className="space-y-4">
            {jobs.map((job) => (
              <Card key={job.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{job.title}</CardTitle>
                        <Badge variant={job.active ? 'default' : 'secondary'}>
                          {job.active ? 'Ativa' : 'Pausada'}
                        </Badge>
                      </div>
                      <CardDescription className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3" />
                          R${job.salary?.min.toLocaleString()} - R${job.salary?.max.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {job.type === 'full-time' ? 'Tempo integral' : job.type}
                        </span>
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={job.active}
                        onCheckedChange={() => handleToggleActive(job.id)}
                      />
                      <Button variant="ghost" size="icon" onClick={() => setEditingJob(job)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteJob(job.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.requirements.slice(0, 3).map((req, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {req.length > 30 ? req.slice(0, 30) + '...' : req}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {jobs.length === 0 && (
            <Card className="p-12 text-center">
              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Plus className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Nenhuma vaga cadastrada</h3>
                <p className="text-muted-foreground mb-4">Crie sua primeira vaga para comecar a receber candidatos.</p>
                <Button onClick={() => setShowNewJobDialog(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Criar primeira vaga
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>

      {/* Edit dialog */}
      <Dialog open={!!editingJob} onOpenChange={(open) => !open && setEditingJob(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Vaga</DialogTitle>
            <DialogDescription>
              Atualize as informacoes da vaga.
            </DialogDescription>
          </DialogHeader>
          {editingJob && <JobForm job={editingJob} onClose={() => setEditingJob(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function JobForm({ job, onClose }: { job?: Job; onClose: () => void }) {
  const [title, setTitle] = useState(job?.title || '')
  const [description, setDescription] = useState(job?.description || '')
  const [location, setLocation] = useState(job?.location || '')
  const [type, setType] = useState(job?.type || 'full-time')
  const [remote, setRemote] = useState(job?.remote ?? true)
  const [salaryMin, setSalaryMin] = useState(job?.salary?.min?.toString() || '')
  const [salaryMax, setSalaryMax] = useState(job?.salary?.max?.toString() || '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to database
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Titulo da vaga</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Senior Frontend Developer"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descricao</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descreva a vaga, responsabilidades e o que voce busca..."
          rows={4}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="location">Localizacao</Label>
          <Input
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Ex: Sao Paulo, SP"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">Tipo de contrato</Label>
          <Select value={type} onValueChange={(v) => setType(v as Job['type'])}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="full-time">Tempo integral</SelectItem>
              <SelectItem value="part-time">Meio periodo</SelectItem>
              <SelectItem value="contract">Contrato</SelectItem>
              <SelectItem value="internship">Estagio</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="salaryMin">Salario minimo (R$)</Label>
          <Input
            id="salaryMin"
            type="number"
            value={salaryMin}
            onChange={(e) => setSalaryMin(e.target.value)}
            placeholder="10000"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="salaryMax">Salario maximo (R$)</Label>
          <Input
            id="salaryMax"
            type="number"
            value={salaryMax}
            onChange={(e) => setSalaryMax(e.target.value)}
            placeholder="20000"
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label>Trabalho remoto</Label>
          <p className="text-sm text-muted-foreground">Permite trabalho remoto?</p>
        </div>
        <Switch checked={remote} onCheckedChange={setRemote} />
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit">
          {job ? 'Salvar alteracoes' : 'Criar vaga'}
        </Button>
      </DialogFooter>
    </form>
  )
}
