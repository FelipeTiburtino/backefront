'use client'

import { motion } from 'framer-motion'
import { Users, Zap, Shield, MessageSquare, BarChart3, Globe } from 'lucide-react'

const features = [
  {
    name: 'Sistema de Match Inteligente',
    description: 'Algoritmo avancado que conecta candidatos e empresas baseado em skills, cultura e expectativas.',
    icon: Users,
  },
  {
    name: 'Swipe Intuitivo',
    description: 'Interface inspirada nos melhores apps de matching. Deslize para a direita para demonstrar interesse.',
    icon: Zap,
  },
  {
    name: 'Chat em Tempo Real',
    description: 'Converse diretamente com seus matches. Agende entrevistas e tire duvidas instantaneamente.',
    icon: MessageSquare,
  },
  {
    name: 'Perfis Verificados',
    description: 'Todos os perfis passam por verificacao para garantir autenticidade e seguranca.',
    icon: Shield,
  },
  {
    name: 'Analytics Detalhado',
    description: 'Acompanhe metricas de engajamento, taxa de match e performance das suas vagas.',
    icon: BarChart3,
  },
  {
    name: 'Alcance Global',
    description: 'Encontre talentos de qualquer lugar. Suporte a trabalho remoto e hibrido.',
    icon: Globe,
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            className="text-base font-semibold leading-7 text-primary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Funcionalidades
          </motion.h2>
          <motion.p
            className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Tudo que voce precisa para recrutar melhor
          </motion.p>
          <motion.p
            className="mt-6 text-lg leading-8 text-muted-foreground text-pretty"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Ferramentas poderosas para empresas e candidatos. Simplifique seu processo 
            de recrutamento com tecnologia de ponta.
          </motion.p>
        </div>
        
        <div className="mx-auto mt-16 max-w-5xl">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                className="relative rounded-2xl bg-card border border-border p-8 hover:border-primary/50 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <dt className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                </dt>
                <dd className="mt-4">
                  <p className="text-lg font-semibold text-foreground">{feature.name}</p>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{feature.description}</p>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
