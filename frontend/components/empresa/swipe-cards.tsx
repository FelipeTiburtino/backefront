'use client'

import { useState, useCallback } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence, PanInfo } from 'framer-motion'
import { mockCandidates, Candidate } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { X, Heart, Star, MapPin, Briefcase, DollarSign, Clock, Undo2 } from 'lucide-react'

interface SwipeCardsProps {
  onMatch?: (candidate: Candidate) => void
}

export function SwipeCards({ onMatch }: SwipeCardsProps) {
  const [candidates, setCandidates] = useState<Candidate[]>([...mockCandidates])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [swipedCandidates, setSwipedCandidates] = useState<{ candidate: Candidate; direction: 'left' | 'right' | 'up' }[]>([])
  const [showMatch, setShowMatch] = useState(false)
  const [matchedCandidate, setMatchedCandidate] = useState<Candidate | null>(null)

  const currentCandidate = candidates[currentIndex]
  const nextCandidate = candidates[currentIndex + 1]

  const handleSwipe = useCallback((direction: 'left' | 'right' | 'up') => {
    if (!currentCandidate) return

    setSwipedCandidates(prev => [...prev, { candidate: currentCandidate, direction }])
    
    // Simulate match on right swipe or super like (50% chance for demo)
    if ((direction === 'right' || direction === 'up') && Math.random() > 0.5) {
      setMatchedCandidate(currentCandidate)
      setShowMatch(true)
      onMatch?.(currentCandidate)
    }

    setCurrentIndex(prev => prev + 1)
  }, [currentCandidate, onMatch])

  const handleUndo = useCallback(() => {
    if (swipedCandidates.length === 0) return
    
    setSwipedCandidates(prev => prev.slice(0, -1))
    setCurrentIndex(prev => Math.max(0, prev - 1))
  }, [swipedCandidates])

  const resetCards = () => {
    setCandidates([...mockCandidates])
    setCurrentIndex(0)
    setSwipedCandidates([])
  }

  if (currentIndex >= candidates.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[600px] text-center px-4">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <Heart className="h-10 w-10 text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Voce viu todos os candidatos!</h3>
        <p className="text-muted-foreground mb-6">Volte mais tarde para ver novos talentos.</p>
        <Button onClick={resetCards}>Ver novamente</Button>
      </div>
    )
  }

  return (
    <>
      <div className="relative flex flex-col items-center">
        {/* Card Stack */}
        <div className="relative w-full max-w-md h-[520px]">
          {/* Background card (next) */}
          {nextCandidate && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full max-w-sm scale-95 opacity-50">
                <CandidateCardStatic candidate={nextCandidate} />
              </div>
            </div>
          )}

          {/* Active card */}
          <AnimatePresence mode="popLayout">
            {currentCandidate && (
              <SwipeableCard
                key={currentCandidate.id}
                candidate={currentCandidate}
                onSwipe={handleSwipe}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <Button
            variant="outline"
            size="icon"
            className="h-14 w-14 rounded-full border-2 hover:border-muted-foreground hover:bg-muted"
            onClick={handleUndo}
            disabled={swipedCandidates.length === 0}
          >
            <Undo2 className="h-6 w-6 text-muted-foreground" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="h-16 w-16 rounded-full border-2 border-destructive/50 hover:border-destructive hover:bg-destructive/10"
            onClick={() => handleSwipe('left')}
          >
            <X className="h-8 w-8 text-destructive" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="h-14 w-14 rounded-full border-2 border-primary/50 hover:border-primary hover:bg-primary/10"
            onClick={() => handleSwipe('up')}
          >
            <Star className="h-6 w-6 text-primary" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="h-16 w-16 rounded-full border-2 border-accent/50 hover:border-accent hover:bg-accent/10"
            onClick={() => handleSwipe('right')}
          >
            <Heart className="h-8 w-8 text-accent" />
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-4 text-sm text-muted-foreground">
          {currentIndex + 1} de {candidates.length} candidatos
        </div>
      </div>

      {/* Match Modal */}
      <Dialog open={showMatch} onOpenChange={setShowMatch}>
        <DialogContent className="sm:max-w-md text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center">
              <span className="text-primary">{"It's a Match!"}</span>
            </DialogTitle>
            <DialogDescription className="text-center">
              Voce e {matchedCandidate?.name} demonstraram interesse mutuo!
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center py-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary">
                <img
                  src={matchedCandidate?.avatar}
                  alt={matchedCandidate?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <Heart className="h-5 w-5 text-accent-foreground" fill="currentColor" />
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold">{matchedCandidate?.name}</h3>
            <p className="text-muted-foreground">{matchedCandidate?.title}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setShowMatch(false)}>
              Continuar
            </Button>
            <Button className="flex-1" onClick={() => {
              setShowMatch(false)
              // Navigate to chat would go here
            }}>
              Enviar mensagem
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function SwipeableCard({ candidate, onSwipe }: { candidate: Candidate; onSwipe: (direction: 'left' | 'right' | 'up') => void }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const rotateZ = useTransform(x, [-200, 200], [-15, 15])
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5])
  
  const likeOpacity = useTransform(x, [0, 100], [0, 1])
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0])
  const superLikeOpacity = useTransform(y, [-100, 0], [1, 0])

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100
    const velocityThreshold = 500

    if (info.offset.y < -threshold || info.velocity.y < -velocityThreshold) {
      onSwipe('up')
    } else if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      onSwipe('right')
    } else if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      onSwipe('left')
    }
  }

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing"
      style={{ x, y, rotateZ, opacity }}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ 
        x: x.get() > 0 ? 300 : x.get() < 0 ? -300 : 0,
        y: y.get() < -50 ? -300 : 0,
        opacity: 0,
        transition: { duration: 0.2 }
      }}
    >
      <div className="relative w-full max-w-sm">
        {/* Like indicator */}
        <motion.div 
          className="absolute top-8 right-8 z-10 px-4 py-2 rounded-lg border-4 border-accent bg-accent/20 rotate-12"
          style={{ opacity: likeOpacity }}
        >
          <span className="text-2xl font-bold text-accent">LIKE</span>
        </motion.div>
        
        {/* Nope indicator */}
        <motion.div 
          className="absolute top-8 left-8 z-10 px-4 py-2 rounded-lg border-4 border-destructive bg-destructive/20 -rotate-12"
          style={{ opacity: nopeOpacity }}
        >
          <span className="text-2xl font-bold text-destructive">NOPE</span>
        </motion.div>
        
        {/* Super Like indicator */}
        <motion.div 
          className="absolute top-8 left-1/2 -translate-x-1/2 z-10 px-4 py-2 rounded-lg border-4 border-primary bg-primary/20"
          style={{ opacity: superLikeOpacity }}
        >
          <span className="text-2xl font-bold text-primary">SUPER</span>
        </motion.div>

        <CandidateCardStatic candidate={candidate} />
      </div>
    </motion.div>
  )
}

function CandidateCardStatic({ candidate }: { candidate: Candidate }) {
  return (
    <div className="w-full h-[520px] rounded-2xl overflow-hidden bg-card border border-border shadow-xl">
      {/* Image */}
      <div className="relative h-64">
        <img
          src={candidate.avatar}
          alt={candidate.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
      </div>
      
      {/* Content */}
      <div className="p-5 -mt-8 relative">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-foreground">{candidate.name}</h3>
            <p className="text-primary font-medium">{candidate.title}</p>
          </div>
        </div>
        
        <div className="mt-3 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{candidate.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            <span>{candidate.experience[0]?.company} - {candidate.experience[0]?.title}</span>
          </div>
          {candidate.salary && (
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              <span>R${candidate.salary.min.toLocaleString()} - R${candidate.salary.max.toLocaleString()}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>
              {candidate.availability === 'immediately' && 'Disponivel imediatamente'}
              {candidate.availability === '2-weeks' && 'Disponivel em 2 semanas'}
              {candidate.availability === '1-month' && 'Disponivel em 1 mes'}
              {candidate.availability === '2-months' && 'Disponivel em 2 meses'}
            </span>
          </div>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {candidate.skills.slice(0, 5).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {candidate.skills.length > 5 && (
            <Badge variant="outline" className="text-xs">
              +{candidate.skills.length - 5}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}
