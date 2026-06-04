'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>Mais de 10.000 matches realizados</span>
            </div>
          </motion.div>
          
          <motion.h1
            className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Encontre o{' '}
            <span className="text-primary">talento perfeito</span>{' '}
            com um swipe.
          </motion.h1>
          
          <motion.p
            className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            A plataforma de recrutamento que conecta empresas aos melhores candidatos 
            de forma rapida, inteligente e intuitiva. Deslize, faca match e contrate.
          </motion.p>
          
          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button size="lg" className="text-base px-8" asChild>
              <Link href="/cadastro">
                Comecar gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8" asChild>
              <Link href="#how-it-works">Ver como funciona</Link>
            </Button>
          </motion.div>
          
          <motion.div
            className="mt-16 flex items-center justify-center gap-8 flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <p className="text-sm text-muted-foreground">Empresas que confiam em nos:</p>
            <div className="flex items-center gap-8 opacity-60">
              <span className="font-semibold text-foreground">TechCorp</span>
              <span className="font-semibold text-foreground">StartupX</span>
              <span className="font-semibold text-foreground">InnovateBR</span>
              <span className="font-semibold text-foreground hidden sm:block">DigitalCo</span>
            </div>
          </motion.div>
        </div>
        
        {/* Hero illustration - Swipe cards preview */}
        <motion.div
          className="mt-16 sm:mt-24"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <div className="relative mx-auto max-w-4xl">
            <div className="rounded-2xl bg-card/50 border border-border p-4 backdrop-blur-sm">
              <div className="flex items-center justify-center gap-4 py-8">
                {/* Card stack preview */}
                <div className="relative">
                  {/* Back card */}
                  <div className="absolute -right-4 -top-2 w-64 h-80 rounded-xl bg-secondary border border-border transform rotate-6 opacity-50" />
                  {/* Middle card */}
                  <div className="absolute -right-2 -top-1 w-64 h-80 rounded-xl bg-secondary border border-border transform rotate-3 opacity-75" />
                  {/* Front card */}
                  <div className="relative w-64 h-80 rounded-xl bg-card border border-border overflow-hidden shadow-2xl">
                    <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20" />
                    <div className="p-4 -mt-8">
                      <div className="w-16 h-16 rounded-full bg-primary/20 border-4 border-card mx-auto" />
                      <div className="mt-4 text-center">
                        <div className="h-4 w-32 bg-secondary rounded mx-auto" />
                        <div className="h-3 w-24 bg-secondary/70 rounded mx-auto mt-2" />
                        <div className="mt-4 flex justify-center gap-2">
                          <div className="h-6 w-16 bg-primary/20 rounded-full" />
                          <div className="h-6 w-16 bg-primary/20 rounded-full" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center">
                        <X className="h-5 w-5 text-destructive" />
                      </div>
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                        <Heart className="h-5 w-5 text-accent" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function X({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

function Heart({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
    </svg>
  )
}
