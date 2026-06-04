'use client'

import { motion } from 'framer-motion'
import { ArrowRight, MousePointerClick, Heart, MessageCircle } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Crie seu perfil',
    description: 'Empresas cadastram suas vagas com requisitos detalhados. Candidatos criam perfis completos com experiencia e portfolio.',
    icon: MousePointerClick,
  },
  {
    number: '02',
    title: 'Deslize e descubra',
    description: 'Navegue por perfis de candidatos ou vagas com um simples gesto. Deslize para a direita se tiver interesse.',
    icon: Heart,
  },
  {
    number: '03',
    title: 'Match e converse',
    description: 'Quando ambos demonstram interesse, e um match! Inicie uma conversa e agende entrevistas diretamente pelo chat.',
    icon: MessageCircle,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            className="text-base font-semibold leading-7 text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Como funciona
          </motion.h2>
          <motion.p
            className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Simples, rapido e eficiente
          </motion.p>
          <motion.p
            className="mt-6 text-lg leading-8 text-muted-foreground text-pretty"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Em tres passos simples, voce esta pronto para encontrar sua proxima 
            contratacao ou oportunidade de carreira.
          </motion.p>
        </div>
        
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary">
                      <step.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-bold">
                      {step.number}
                    </span>
                  </div>
                  
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                
                {/* Arrow connector (hidden on mobile and last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full -translate-x-1/2">
                    <ArrowRight className="h-6 w-6 text-muted-foreground/30 mx-auto" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
