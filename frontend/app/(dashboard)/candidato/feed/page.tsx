'use client'

import { CandidatoHeader } from '@/components/candidato/sidebar'
import { JobSwipeCards } from '@/components/candidato/job-swipe-cards'

export default function FeedPage() {
  return (
    <div className="min-h-screen bg-background">
      <CandidatoHeader title="Explorar Vagas" />
      
      <main className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Encontre sua vaga ideal</h2>
            <p className="text-muted-foreground">
              Deslize para a direita para demonstrar interesse, para a esquerda para passar
            </p>
          </div>
          
          <JobSwipeCards />
        </div>
      </main>
    </div>
  )
}
