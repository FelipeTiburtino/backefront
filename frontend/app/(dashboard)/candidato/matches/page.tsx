'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CandidatoHeader } from '@/components/candidato/sidebar'
import { mockCompanies, mockJobs, mockMatches, Company, Job, Match } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MessageSquare, MapPin, Building2, Calendar, Heart, Clock, DollarSign } from 'lucide-react'

interface MatchWithDetails extends Match {
  company: Company
  job?: Job
}

export default function MatchesPage() {
  const [matches] = useState<MatchWithDetails[]>(() => 
    mockMatches
      .filter(m => m.status === 'matched')
      .map(m => ({
        ...m,
        company: mockCompanies.find(c => c.id === m.companyId)!,
        job: mockJobs.find(j => j.id === m.jobId)
      }))
  )

  const [pending] = useState<MatchWithDetails[]>(() =>
    mockMatches
      .filter(m => m.status === 'pending' && m.candidateLiked)
      .map(m => ({
        ...m,
        company: mockCompanies.find(c => c.id === m.companyId)!,
        job: mockJobs.find(j => j.id === m.jobId)
      }))
  )

  return (
    <div className="min-h-screen bg-background">
      <CandidatoHeader title="Matches" />
      
      <main className="p-6">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="matches" className="space-y-6">
            <TabsList>
              <TabsTrigger value="matches" className="gap-2">
                <Heart className="h-4 w-4" />
                Matches ({matches.length})
              </TabsTrigger>
              <TabsTrigger value="pending" className="gap-2">
                <Clock className="h-4 w-4" />
                Aguardando ({pending.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="matches" className="space-y-4">
              {matches.length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="flex flex-col items-center">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Heart className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Nenhum match ainda</h3>
                    <p className="text-muted-foreground mb-4">Continue explorando vagas para fazer matches.</p>
                    <Button asChild>
                      <Link href="/candidato/feed">Explorar vagas</Link>
                    </Button>
                  </div>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {matches.map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              {pending.length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="flex flex-col items-center">
                    <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                      <Clock className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Nenhuma empresa aguardando</h3>
                    <p className="text-muted-foreground">Vagas que voce curtiu aparecerao aqui ate darem match.</p>
                  </div>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pending.map((match) => (
                    <PendingCard key={match.id} match={match} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}

function MatchCard({ match }: { match: MatchWithDetails }) {
  return (
    <Card className="overflow-hidden hover:border-primary/50 transition-colors">
      <div className="relative h-32 bg-gradient-to-br from-primary/20 to-accent/20">
        <div className="absolute -bottom-8 left-4">
          <Avatar className="h-16 w-16 border-4 border-card">
            <AvatarImage src={match.company.logo} />
            <AvatarFallback><Building2 className="h-8 w-8" /></AvatarFallback>
          </Avatar>
        </div>
        <div className="absolute top-2 right-2">
          <Badge className="bg-accent text-accent-foreground">Match!</Badge>
        </div>
      </div>
      
      <CardContent className="pt-10 pb-4">
        <h3 className="font-semibold text-foreground">{match.company.name}</h3>
        {match.job && (
          <p className="text-sm text-primary">{match.job.title}</p>
        )}
        
        <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3" />
            <span>{match.company.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="h-3 w-3" />
            <span>{match.company.industry}</span>
          </div>
          {match.job?.salary && (
            <div className="flex items-center gap-2">
              <DollarSign className="h-3 w-3" />
              <span>R${match.job.salary.min.toLocaleString()} - R${match.job.salary.max.toLocaleString()}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3" />
            <span>Match em {match.matchedAt?.toLocaleDateString('pt-BR')}</span>
          </div>
        </div>
        
        <Button className="w-full mt-4" asChild>
          <Link href={`/candidato/chat?match=${match.id}`}>
            <MessageSquare className="mr-2 h-4 w-4" />
            Enviar mensagem
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}

function PendingCard({ match }: { match: MatchWithDetails }) {
  return (
    <Card className="overflow-hidden opacity-80">
      <div className="relative h-32 bg-gradient-to-br from-muted to-secondary">
        <div className="absolute -bottom-8 left-4">
          <Avatar className="h-16 w-16 border-4 border-card">
            <AvatarImage src={match.company.logo} />
            <AvatarFallback><Building2 className="h-8 w-8" /></AvatarFallback>
          </Avatar>
        </div>
        <div className="absolute top-2 right-2">
          <Badge variant="secondary">Aguardando</Badge>
        </div>
      </div>
      
      <CardContent className="pt-10 pb-4">
        <h3 className="font-semibold text-foreground">{match.company.name}</h3>
        {match.job && (
          <p className="text-sm text-muted-foreground">{match.job.title}</p>
        )}
        
        <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3" />
            <span>{match.company.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3 w-3" />
            <span>Voce curtiu em {match.createdAt.toLocaleDateString('pt-BR')}</span>
          </div>
        </div>
        
        <p className="mt-4 text-sm text-muted-foreground text-center">
          Aguardando a empresa demonstrar interesse
        </p>
      </CardContent>
    </Card>
  )
}
