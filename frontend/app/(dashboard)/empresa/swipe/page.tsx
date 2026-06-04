'use client'

import { EmpresaHeader } from '@/components/empresa/sidebar'
import { SwipeCards } from '@/components/empresa/swipe-cards'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Heart, Star, Users } from 'lucide-react'

export default function SwipePage() {
  return (
    <div className="min-h-screen bg-background">
      <EmpresaHeader title="Descobrir Talentos" />
      
      <main className="p-6">
        <div className="max-w-6xl mx-auto">
          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">45</p>
                  <p className="text-sm text-muted-foreground">Swipes restantes hoje</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Heart className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">12</p>
                  <p className="text-sm text-muted-foreground">Matches este mes</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex items-center gap-4 p-4">
                <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center">
                  <Star className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">5</p>
                  <p className="text-sm text-muted-foreground">Super Likes restantes</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Swipe area */}
          <div className="flex justify-center">
            <div className="w-full max-w-lg">
              <SwipeCards />
            </div>
          </div>

          {/* Tips */}
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Dica: Arraste para a <Badge variant="secondary">direita</Badge> para curtir, 
              <Badge variant="secondary" className="ml-1">esquerda</Badge> para passar, 
              ou <Badge variant="secondary" className="ml-1">cima</Badge> para Super Like
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
