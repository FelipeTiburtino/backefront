// Tipos principais
export interface User {
  id: string
  email: string
  name: string
  type: 'company' | 'candidate'
  avatar?: string
  createdAt: Date
}

export interface Company {
  id: string
  userId: string
  name: string
  logo?: string
  description: string
  industry: string
  size: '1-10' | '11-50' | '51-200' | '201-500' | '500+'
  location: string
  website?: string
  plan: 'free' | 'pro' | 'business'
  swipesRemaining: number
  matchesThisMonth: number
}

export interface Candidate {
  id: string
  userId: string
  name: string
  avatar?: string
  title: string
  bio: string
  location: string
  experience: Experience[]
  education: Education[]
  skills: string[]
  portfolio?: PortfolioItem[]
  salary?: {
    min: number
    max: number
    currency: string
  }
  availability: 'immediately' | '2-weeks' | '1-month' | '2-months'
  remote: boolean
  relocate: boolean
}

export interface Experience {
  id: string
  company: string
  title: string
  startDate: string
  endDate?: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate?: string
}

export interface PortfolioItem {
  id: string
  title: string
  description: string
  url?: string
  image?: string
}

export interface Job {
  id: string
  companyId: string
  company: Pick<Company, 'id' | 'name' | 'logo' | 'location' | 'industry'>
  title: string
  description: string
  requirements: string[]
  benefits: string[]
  salary?: {
    min: number
    max: number
    currency: string
  }
  type: 'full-time' | 'part-time' | 'contract' | 'internship'
  remote: boolean
  location: string
  createdAt: Date
  active: boolean
}

export interface Match {
  id: string
  candidateId: string
  companyId: string
  jobId?: string
  candidate?: Candidate
  company?: Company
  job?: Job
  status: 'pending' | 'matched' | 'rejected'
  candidateLiked: boolean
  companyLiked: boolean
  matchedAt?: Date
  createdAt: Date
}

export interface Message {
  id: string
  matchId: string
  senderId: string
  senderType: 'company' | 'candidate'
  content: string
  createdAt: Date
  read: boolean
}

export interface Conversation {
  matchId: string
  otherParty: {
    id: string
    name: string
    avatar?: string
    type: 'company' | 'candidate'
  }
  lastMessage?: Message
  unreadCount: number
}

// Dados mockados
export const mockCandidates: Candidate[] = [
  {
    id: 'c1',
    userId: 'u1',
    name: 'Ana Silva',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    title: 'Desenvolvedora Full Stack Senior',
    bio: 'Apaixonada por criar solucoes digitais que impactam positivamente a vida das pessoas. 8 anos de experiencia com React, Node.js e cloud.',
    location: 'Sao Paulo, SP',
    experience: [
      {
        id: 'e1',
        company: 'Tech Solutions',
        title: 'Senior Full Stack Developer',
        startDate: '2021-01',
        current: true,
        description: 'Lideranca tecnica de equipe de 5 devs. Arquitetura de microservicos e migracao para cloud AWS.'
      },
      {
        id: 'e2',
        company: 'StartupXYZ',
        title: 'Full Stack Developer',
        startDate: '2018-03',
        endDate: '2020-12',
        current: false,
        description: 'Desenvolvimento de plataforma SaaS do zero ao scale de 100k usuarios.'
      }
    ],
    education: [
      {
        id: 'ed1',
        institution: 'USP',
        degree: 'Bacharelado',
        field: 'Ciencia da Computacao',
        startDate: '2012',
        endDate: '2016'
      }
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'PostgreSQL', 'Docker', 'Kubernetes'],
    portfolio: [
      {
        id: 'p1',
        title: 'E-commerce Platform',
        description: 'Plataforma completa de e-commerce com 50k usuarios ativos',
        url: 'https://example.com'
      }
    ],
    salary: { min: 18000, max: 25000, currency: 'BRL' },
    availability: 'immediately',
    remote: true,
    relocate: false
  },
  {
    id: 'c2',
    userId: 'u2',
    name: 'Carlos Mendes',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    title: 'Product Designer',
    bio: 'Designer de produto com foco em UX Research e Design Systems. Acredito que bom design e invisivel.',
    location: 'Rio de Janeiro, RJ',
    experience: [
      {
        id: 'e3',
        company: 'Design Co',
        title: 'Senior Product Designer',
        startDate: '2020-06',
        current: true,
        description: 'Criacao de design system usado por 15 produtos. UX research com mais de 200 usuarios.'
      }
    ],
    education: [
      {
        id: 'ed2',
        institution: 'PUC-Rio',
        degree: 'Bacharelado',
        field: 'Design',
        startDate: '2014',
        endDate: '2018'
      }
    ],
    skills: ['Figma', 'Design Systems', 'UX Research', 'Prototyping', 'User Testing', 'Accessibility'],
    salary: { min: 15000, max: 20000, currency: 'BRL' },
    availability: '2-weeks',
    remote: true,
    relocate: true
  },
  {
    id: 'c3',
    userId: 'u3',
    name: 'Julia Costa',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    title: 'Data Scientist',
    bio: 'Transformo dados em insights acionaveis. Especialista em ML e analytics para decisoes de produto.',
    location: 'Belo Horizonte, MG',
    experience: [
      {
        id: 'e4',
        company: 'Analytics Corp',
        title: 'Data Scientist',
        startDate: '2019-01',
        current: true,
        description: 'Modelos de ML que aumentaram conversao em 35%. Pipeline de dados processando 1TB/dia.'
      }
    ],
    education: [
      {
        id: 'ed3',
        institution: 'UFMG',
        degree: 'Mestrado',
        field: 'Estatistica',
        startDate: '2016',
        endDate: '2018'
      }
    ],
    skills: ['Python', 'Machine Learning', 'SQL', 'Spark', 'TensorFlow', 'Data Visualization'],
    salary: { min: 16000, max: 22000, currency: 'BRL' },
    availability: '1-month',
    remote: true,
    relocate: false
  },
  {
    id: 'c4',
    userId: 'u4',
    name: 'Pedro Santos',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    title: 'DevOps Engineer',
    bio: 'Especialista em infraestrutura cloud e automacao. Reducao de 60% em custos de infra em projetos anteriores.',
    location: 'Curitiba, PR',
    experience: [
      {
        id: 'e5',
        company: 'Cloud Masters',
        title: 'Senior DevOps Engineer',
        startDate: '2020-03',
        current: true,
        description: 'Migracao de infra on-premise para AWS. CI/CD para 50+ repositorios.'
      }
    ],
    education: [
      {
        id: 'ed4',
        institution: 'UTFPR',
        degree: 'Bacharelado',
        field: 'Engenharia de Computacao',
        startDate: '2013',
        endDate: '2017'
      }
    ],
    skills: ['AWS', 'Terraform', 'Kubernetes', 'Docker', 'CI/CD', 'Linux', 'Monitoring'],
    salary: { min: 17000, max: 24000, currency: 'BRL' },
    availability: 'immediately',
    remote: true,
    relocate: true
  },
  {
    id: 'c5',
    userId: 'u5',
    name: 'Mariana Oliveira',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    title: 'Frontend Developer',
    bio: 'Especialista em React e performance web. Contribuidora open source e palestrante em conferencias.',
    location: 'Florianopolis, SC',
    experience: [
      {
        id: 'e6',
        company: 'Web Agency',
        title: 'Senior Frontend Developer',
        startDate: '2019-08',
        current: true,
        description: 'Desenvolvimento de SPAs de alta performance. Reducao de 40% no tempo de carregamento.'
      }
    ],
    education: [
      {
        id: 'ed5',
        institution: 'UFSC',
        degree: 'Bacharelado',
        field: 'Sistemas de Informacao',
        startDate: '2014',
        endDate: '2018'
      }
    ],
    skills: ['React', 'Next.js', 'TypeScript', 'CSS', 'Performance', 'Testing', 'Accessibility'],
    salary: { min: 14000, max: 19000, currency: 'BRL' },
    availability: '2-weeks',
    remote: true,
    relocate: false
  }
]

export const mockCompanies: Company[] = [
  {
    id: 'comp1',
    userId: 'cu1',
    name: 'TechVentures',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
    description: 'Startup de tecnologia focada em solucoes B2B SaaS para o mercado financeiro.',
    industry: 'Fintech',
    size: '51-200',
    location: 'Sao Paulo, SP',
    website: 'https://techventures.com',
    plan: 'pro',
    swipesRemaining: 45,
    matchesThisMonth: 12
  },
  {
    id: 'comp2',
    userId: 'cu2',
    name: 'Digital Health',
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
    description: 'Revolucionando a saude digital no Brasil com telemedicina e IA.',
    industry: 'HealthTech',
    size: '11-50',
    location: 'Rio de Janeiro, RJ',
    website: 'https://digitalhealth.com.br',
    plan: 'business',
    swipesRemaining: 999,
    matchesThisMonth: 28
  },
  {
    id: 'comp3',
    userId: 'cu3',
    name: 'EduTech Brasil',
    logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop',
    description: 'Plataforma de educacao online que ja impactou mais de 1 milhao de estudantes.',
    industry: 'EdTech',
    size: '201-500',
    location: 'Belo Horizonte, MG',
    plan: 'business',
    swipesRemaining: 999,
    matchesThisMonth: 45
  }
]

export const mockJobs: Job[] = [
  {
    id: 'j1',
    companyId: 'comp1',
    company: {
      id: 'comp1',
      name: 'TechVentures',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      location: 'Sao Paulo, SP',
      industry: 'Fintech'
    },
    title: 'Senior Full Stack Developer',
    description: 'Buscamos um desenvolvedor senior para liderar a arquitetura de nossa plataforma de pagamentos.',
    requirements: [
      '5+ anos de experiencia com desenvolvimento web',
      'Dominio de React e Node.js',
      'Experiencia com arquitetura de microservicos',
      'Conhecimento em sistemas financeiros e um diferencial'
    ],
    benefits: [
      'Salario competitivo + equity',
      'Plano de saude e dental',
      'Horario flexivel',
      'Budget para educacao',
      'Home office permanente'
    ],
    salary: { min: 18000, max: 28000, currency: 'BRL' },
    type: 'full-time',
    remote: true,
    location: 'Sao Paulo, SP (Remoto)',
    createdAt: new Date('2024-01-15'),
    active: true
  },
  {
    id: 'j2',
    companyId: 'comp2',
    company: {
      id: 'comp2',
      name: 'Digital Health',
      logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
      location: 'Rio de Janeiro, RJ',
      industry: 'HealthTech'
    },
    title: 'Product Designer',
    description: 'Procuramos um designer apaixonado por saude digital para criar experiencias que salvam vidas.',
    requirements: [
      '3+ anos de experiencia com product design',
      'Portfolio demonstrando projetos de UX',
      'Experiencia com design systems',
      'Conhecimento em acessibilidade'
    ],
    benefits: [
      'Salario competitivo',
      'Plano de saude premium',
      'Gympass',
      'Day off no aniversario',
      'Participacao nos lucros'
    ],
    salary: { min: 12000, max: 18000, currency: 'BRL' },
    type: 'full-time',
    remote: true,
    location: 'Rio de Janeiro, RJ (Hibrido)',
    createdAt: new Date('2024-01-20'),
    active: true
  },
  {
    id: 'j3',
    companyId: 'comp3',
    company: {
      id: 'comp3',
      name: 'EduTech Brasil',
      logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop',
      location: 'Belo Horizonte, MG',
      industry: 'EdTech'
    },
    title: 'Data Scientist',
    description: 'Junte-se a nos para usar dados e IA para personalizar a educacao de milhoes de estudantes.',
    requirements: [
      'Mestrado ou PhD em area quantitativa',
      'Experiencia com Python e ML',
      'Conhecimento em NLP e um diferencial',
      'Habilidade de comunicar insights para stakeholders'
    ],
    benefits: [
      'Salario competitivo',
      'Equity',
      'Cursos gratuitos na plataforma',
      'Horario flexivel',
      'Ambiente inovador'
    ],
    salary: { min: 15000, max: 22000, currency: 'BRL' },
    type: 'full-time',
    remote: true,
    location: 'Belo Horizonte, MG (Remoto)',
    createdAt: new Date('2024-01-25'),
    active: true
  },
  {
    id: 'j4',
    companyId: 'comp1',
    company: {
      id: 'comp1',
      name: 'TechVentures',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      location: 'Sao Paulo, SP',
      industry: 'Fintech'
    },
    title: 'DevOps Engineer',
    description: 'Buscamos um especialista em infraestrutura para escalar nossa plataforma para milhoes de transacoes.',
    requirements: [
      '4+ anos de experiencia com DevOps/SRE',
      'Certificacao AWS ou GCP',
      'Experiencia com Kubernetes e Terraform',
      'Conhecimento em observabilidade'
    ],
    benefits: [
      'Salario competitivo + equity',
      'Plano de saude e dental',
      'Budget para certificacoes',
      'Home office permanente',
      'Equipamento top'
    ],
    salary: { min: 16000, max: 24000, currency: 'BRL' },
    type: 'full-time',
    remote: true,
    location: 'Sao Paulo, SP (Remoto)',
    createdAt: new Date('2024-01-28'),
    active: true
  },
  {
    id: 'j5',
    companyId: 'comp2',
    company: {
      id: 'comp2',
      name: 'Digital Health',
      logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
      location: 'Rio de Janeiro, RJ',
      industry: 'HealthTech'
    },
    title: 'Frontend Developer',
    description: 'Crie interfaces incriveis para nossa plataforma de telemedicina.',
    requirements: [
      '3+ anos de experiencia com React',
      'Conhecimento em Next.js e TypeScript',
      'Experiencia com testes automatizados',
      'Atencao a detalhes e acessibilidade'
    ],
    benefits: [
      'Salario competitivo',
      'Plano de saude premium',
      'Horario flexivel',
      'Ambiente colaborativo',
      'Crescimento rapido'
    ],
    salary: { min: 10000, max: 16000, currency: 'BRL' },
    type: 'full-time',
    remote: true,
    location: 'Rio de Janeiro, RJ (Remoto)',
    createdAt: new Date('2024-02-01'),
    active: true
  }
]

export const mockMatches: Match[] = [
  {
    id: 'm1',
    candidateId: 'c1',
    companyId: 'comp1',
    jobId: 'j1',
    status: 'matched',
    candidateLiked: true,
    companyLiked: true,
    matchedAt: new Date('2024-02-01'),
    createdAt: new Date('2024-01-30')
  },
  {
    id: 'm2',
    candidateId: 'c2',
    companyId: 'comp2',
    jobId: 'j2',
    status: 'matched',
    candidateLiked: true,
    companyLiked: true,
    matchedAt: new Date('2024-02-02'),
    createdAt: new Date('2024-02-01')
  },
  {
    id: 'm3',
    candidateId: 'c3',
    companyId: 'comp3',
    jobId: 'j3',
    status: 'pending',
    candidateLiked: true,
    companyLiked: false,
    createdAt: new Date('2024-02-03')
  }
]

export const mockMessages: Message[] = [
  {
    id: 'msg1',
    matchId: 'm1',
    senderId: 'comp1',
    senderType: 'company',
    content: 'Oi Ana! Ficamos muito impressionados com seu perfil. Gostariamos de agendar uma conversa para conhece-la melhor.',
    createdAt: new Date('2024-02-01T10:00:00'),
    read: true
  },
  {
    id: 'msg2',
    matchId: 'm1',
    senderId: 'c1',
    senderType: 'candidate',
    content: 'Ola! Obrigada pelo contato. Tenho muito interesse na vaga. Quando podemos conversar?',
    createdAt: new Date('2024-02-01T11:30:00'),
    read: true
  },
  {
    id: 'msg3',
    matchId: 'm1',
    senderId: 'comp1',
    senderType: 'company',
    content: 'Que tal quinta-feira as 14h? Podemos fazer uma call pelo Google Meet.',
    createdAt: new Date('2024-02-01T14:00:00'),
    read: true
  },
  {
    id: 'msg4',
    matchId: 'm2',
    senderId: 'comp2',
    senderType: 'company',
    content: 'Carlos, adoramos seu portfolio! Voce estaria disponivel para um desafio tecnico?',
    createdAt: new Date('2024-02-02T09:00:00'),
    read: false
  }
]

// Planos de assinatura
export const subscriptionPlans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    currency: 'BRL',
    period: 'mes',
    features: [
      '10 swipes por dia',
      '3 matches por mes',
      'Chat basico',
      '1 vaga ativa'
    ],
    limitations: [
      'Sem Super Likes',
      'Sem filtros avancados',
      'Sem analytics'
    ],
    recommended: false
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 199,
    currency: 'BRL',
    period: 'mes',
    features: [
      '50 swipes por dia',
      '20 matches por mes',
      'Chat ilimitado',
      '5 vagas ativas',
      '5 Super Likes por dia',
      'Filtros avancados',
      'Destaque no feed'
    ],
    limitations: [],
    recommended: true
  },
  {
    id: 'business',
    name: 'Business',
    price: 499,
    currency: 'BRL',
    period: 'mes',
    features: [
      'Swipes ilimitados',
      'Matches ilimitados',
      'Chat ilimitado',
      'Vagas ilimitadas',
      'Super Likes ilimitados',
      'Filtros avancados',
      'Destaque premium no feed',
      'Analytics detalhado',
      'API de integracao',
      'Suporte prioritario'
    ],
    limitations: [],
    recommended: false
  }
]

// Helper para simular usuario logado
export const mockCurrentUser: User = {
  id: 'cu1',
  email: 'empresa@techventures.com',
  name: 'TechVentures',
  type: 'company',
  createdAt: new Date('2023-06-01')
}

export const mockCurrentCompany: Company = mockCompanies[0]

export const mockCurrentCandidate: Candidate = mockCandidates[0]
