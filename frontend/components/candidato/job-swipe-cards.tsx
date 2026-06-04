'use client'

import { useState, useCallback } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence, PanInfo } from 'framer-motion'
import { mockJobs, Job } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { X, Heart, Star, MapPin, Building2, DollarSign, Briefcase, Undo2, Globe } from 'lucide-react'

interface JobSwipeCardsProps {
  onMatch?: (job: Job) => void
}

export function JobSwipeCards({ onMatch }: JobSwipeCardsProps) {
  const [jobs, setJobs] = useState<Job[]>([...mockJobs])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [swipedJobs, setSwipedJobs] = useState<{ job: Job; direction: 'left' | 'right' | 'up' }[]>([])
  const [showMatch, setShowMatch] = useState(false)
  const [matchedJob, setMatchedJob] = useState<Job | null>(null)

  const currentJob = jobs[currentIndex]
  const nextJob = jobs[currentIndex + 1]

  const handleSwipe = useCallback((direction: 'left' | 'right' | 'up') => {
    if (!currentJob) return

    setSwipedJobs(prev => [...prev, { job: currentJob, direction }])
    
    // Simulate match on right swipe or super like (50% chance for demo)
    if ((direction === 'right' || direction === 'up') && Math.random() > 0.5) {
      setMatchedJob(currentJob)
      setShowMatch(true)
      onMatch?.(currentJob)
    }

    setCurrentIndex(prev => prev + 1)
  }, [currentJob, onMatch])

  const handleUndo = useCallback(() => {
    if (swipedJobs.length === 0) return
    
    setSwipedJobs(prev => prev.slice(0, -1))
    setCurrentIndex(prev => Math.max(0, prev - 1))
  }, [swipedJobs])

  const resetCards = () => {
    setJobs([...mockJobs])
    setCurrentIndex(0)
    setSwipedJobs([])
  }

  if (currentIndex >= jobs.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[600px] text-center px-4">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <Briefcase className="h-10 w-10 text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Voce viu todas as vagas!</h3>
        <p className="text-muted-foreground mb-6">Volte mais tarde para ver novas oportunidades.</p>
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
          {nextJob && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full max-w-sm scale-95 opacity-50">
                <JobCardStatic job={nextJob} />
              </div>
            </div>
          )}

          {/* Active card */}
          <AnimatePresence mode="popLayout">
            {currentJob && (
              <SwipeableJobCard
                key={currentJob.id}
                job={currentJob}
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
            disabled={swipedJobs.length === 0}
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
          {currentIndex + 1} de {jobs.length} vagas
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
              Voce e {matchedJob?.company.name} demonstraram interesse mutuo!
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center py-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary">
                <img
                  src={matchedJob?.company.logo}
                  alt={matchedJob?.company.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <Heart className="h-5 w-5 text-accent-foreground" fill="currentColor" />
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold">{matchedJob?.company.name}</h3>
            <p className="text-primary">{matchedJob?.title}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setShowMatch(false)}>
              Continuar
            </Button>
            <Button className="flex-1" onClick={() => {
              setShowMatch(false)
            }}>
              Enviar mensagem
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function SwipeableJobCard({ job, onSwipe }: { job: Job; onSwipe: (direction: 'left' | 'right' | 'up') => void }) {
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

        <JobCardStatic job={job} />
      </div>
    </motion.div>
  )
}

function JobCardStatic({ job }: { job: Job }) {
  return (
    <div className="w-full h-[520px] rounded-2xl overflow-hidden bg-card border border-border shadow-xl">
      {/* Company logo header */}
      <div className="relative h-40 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20 flex items-center justify-center">
        <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-card shadow-lg">
          <img
            src={job.company.logo}
            alt={job.company.name}
            className="w-full h-full object-cover"
          />
        </div>
        {job.remote && (
          <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
            <Globe className="w-3 h-3 mr-1" />
            Remoto
          </Badge>
        )}
      </div>
      
      {/* Content */}
      <div className="p-5">
        <div className="text-center mb-4">
          <h3 className="text-xl font-bold text-foreground">{job.title}</h3>
          <p className="text-primary font-medium">{job.company.name}</p>
        </div>
        
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 shrink-0" />
            <span>{job.company.industry}</span>
          </div>
          {job.salary && (
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 shrink-0" />
              <span>R${job.salary.min.toLocaleString()} - R${job.salary.max.toLocaleString()}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 shrink-0" />
            <span>
              {job.type === 'full-time' && 'Tempo integral'}
              {job.type === 'part-time' && 'Meio periodo'}
              {job.type === 'contract' && 'Contrato'}
              {job.type === 'internship' && 'Estagio'}
            </span>
          </div>
        </div>
        
        <p className="mt-4 text-sm text-muted-foreground line-clamp-3">
          {job.description}
        </p>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {job.requirements.slice(0, 3).map((req, i) => (
            <Badge key={i} variant="secondary" className="text-xs">
              {req.split(' ').slice(0, 3).join(' ')}...
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}
