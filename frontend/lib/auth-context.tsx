'use client'

import { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react'
import { Company, Candidate, mockCompanies, mockCandidates } from './mock-data'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

interface User {
  id: number
  nome: string
  email: string
  tipo: 'company' | 'candidate'
}

interface AuthContextType {
  user: User | null
  company: Company | null
  candidate: Candidate | null
  isLoading: boolean
  login: (email: string, password: string, tipo?: 'company' | 'candidate') => Promise<{ success: boolean; error?: string }>
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updateCandidate: (data: Partial<Candidate>) => void
  updateCompany: (data: Partial<Company>) => void
}

interface RegisterData {
  email: string
  password: string
  name: string
  type: 'company' | 'candidate'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [candidateData, setCandidateData] = useState<Candidate | null>(null)
  const [companyData, setCompanyData] = useState<Company | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Helper to set cookie
  const setCookie = (name: string, value: string) => {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=604800; SameSite=Lax`
  }

  // Helper to delete cookie
  const deleteCookie = (name: string) => {
    document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`
  }

  useEffect(() => {
    const savedUser = localStorage.getItem('talentmatch_user')
    const savedCandidate = localStorage.getItem('talentmatch_candidate')
    const savedCompany = localStorage.getItem('talentmatch_company')
    
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser)
      setUser(parsedUser)
      // Sync to cookie for middleware
      setCookie('talentmatch_user', savedUser)
      
      if (parsedUser.tipo === 'candidate') {
        if (savedCandidate) {
          setCandidateData(JSON.parse(savedCandidate))
        } else {
          // Use mock data for demo
          const mockCandidate = mockCandidates[0]
          setCandidateData({ ...mockCandidate, name: parsedUser.nome })
          localStorage.setItem('talentmatch_candidate', JSON.stringify({ ...mockCandidate, name: parsedUser.nome }))
        }
      } else if (parsedUser.tipo === 'company') {
        if (savedCompany) {
          setCompanyData(JSON.parse(savedCompany))
        } else {
          // Use mock data for demo
          const mockCompany = mockCompanies[0]
          setCompanyData({ ...mockCompany, name: parsedUser.nome })
          localStorage.setItem('talentmatch_company', JSON.stringify({ ...mockCompany, name: parsedUser.nome }))
        }
      }
    } else {
      deleteCookie('talentmatch_user')
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, tipo?: 'company' | 'candidate'): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      const res = await fetch(`${API_URL}/usuarios/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha: password }),
      })

      if (!res.ok) throw new Error('Email ou senha invalidos')

      const data = await res.json()
      
      // Use tipo from parameter if provided, otherwise check saved preference or determine from email
      let userType: 'company' | 'candidate' = tipo || 'candidate'
      if (!tipo) {
        const savedType = localStorage.getItem('talentmatch_user_type')
        if (savedType) {
          userType = savedType as 'company' | 'candidate'
        } else {
          const isCompany = email.includes('empresa') || email.includes('company') || email.includes('@tech')
          userType = isCompany ? 'company' : 'candidate'
        }
      }

      const loggedUser: User = {
        id: data.id,
        nome: data.nome,
        email: data.email,
        tipo: userType,
      }

      setUser(loggedUser)
      localStorage.setItem('talentmatch_user', JSON.stringify(loggedUser))
      localStorage.setItem('talentmatch_user_type', userType)
      setCookie('talentmatch_user', JSON.stringify(loggedUser))

      // Load profile data based on user type
      if (userType === 'candidate') {
        const mockCandidate = mockCandidates[0]
        const candidateProfile = { ...mockCandidate, name: data.nome, userId: String(data.id) }
        setCandidateData(candidateProfile)
        localStorage.setItem('talentmatch_candidate', JSON.stringify(candidateProfile))
      } else {
        const mockCompany = mockCompanies[0]
        const companyProfile = { ...mockCompany, name: data.nome, userId: String(data.id) }
        setCompanyData(companyProfile)
        localStorage.setItem('talentmatch_company', JSON.stringify(companyProfile))
      }

      return { success: true }
    } catch {
      // Fallback para modo demo sem backend
      const userType: 'company' | 'candidate' = tipo || (email.includes('empresa') ? 'company' : 'candidate')
      
      const demoUser: User = {
        id: Date.now(),
        nome: email.split('@')[0],
        email: email,
        tipo: userType,
      }

      setUser(demoUser)
      localStorage.setItem('talentmatch_user', JSON.stringify(demoUser))
      localStorage.setItem('talentmatch_user_type', userType)
      setCookie('talentmatch_user', JSON.stringify(demoUser))

      if (userType === 'candidate') {
        const mockCandidate = mockCandidates[0]
        const candidateProfile = { ...mockCandidate, name: demoUser.nome, userId: String(demoUser.id) }
        setCandidateData(candidateProfile)
        localStorage.setItem('talentmatch_candidate', JSON.stringify(candidateProfile))
      } else {
        const mockCompany = mockCompanies[0]
        const companyProfile = { ...mockCompany, name: demoUser.nome, userId: String(demoUser.id) }
        setCompanyData(companyProfile)
        localStorage.setItem('talentmatch_company', JSON.stringify(companyProfile))
      }

      return { success: true }
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      const res = await fetch(`${API_URL}/usuarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: data.name, email: data.email, senha: data.password, tipo: data.type }),
      })

      if (!res.ok) throw new Error('Erro ao criar conta.')

      const saved = await res.json()
      const newUser: User = {
        id: saved.id,
        nome: saved.nome,
        email: saved.email,
        tipo: data.type,
      }

      setUser(newUser)
      localStorage.setItem('talentmatch_user', JSON.stringify(newUser))
      localStorage.setItem('talentmatch_user_type', data.type)
      setCookie('talentmatch_user', JSON.stringify(newUser))

      // Initialize profile based on type
      if (data.type === 'candidate') {
        const newCandidate: Candidate = {
          id: `c_${saved.id}`,
          userId: String(saved.id),
          name: data.name,
          title: '',
          bio: '',
          location: '',
          experience: [],
          education: [],
          skills: [],
          availability: 'immediately',
          remote: true,
          relocate: false,
        }
        setCandidateData(newCandidate)
        localStorage.setItem('talentmatch_candidate', JSON.stringify(newCandidate))
      } else {
        const newCompany: Company = {
          id: `comp_${saved.id}`,
          userId: String(saved.id),
          name: data.name,
          description: '',
          industry: '',
          size: '1-10',
          location: '',
          plan: 'free',
          swipesRemaining: 10,
          matchesThisMonth: 0,
        }
        setCompanyData(newCompany)
        localStorage.setItem('talentmatch_company', JSON.stringify(newCompany))
      }

      return { success: true }
    } catch {
      // Fallback para modo demo
      const demoId = Date.now()
      const newUser: User = {
        id: demoId,
        nome: data.name,
        email: data.email,
        tipo: data.type,
      }

      setUser(newUser)
      localStorage.setItem('talentmatch_user', JSON.stringify(newUser))
      localStorage.setItem('talentmatch_user_type', data.type)
      setCookie('talentmatch_user', JSON.stringify(newUser))

      if (data.type === 'candidate') {
        const mockCandidate = mockCandidates[0]
        const newCandidate: Candidate = {
          ...mockCandidate,
          id: `c_${demoId}`,
          userId: String(demoId),
          name: data.name,
        }
        setCandidateData(newCandidate)
        localStorage.setItem('talentmatch_candidate', JSON.stringify(newCandidate))
      } else {
        const mockCompany = mockCompanies[0]
        const newCompany: Company = {
          ...mockCompany,
          id: `comp_${demoId}`,
          userId: String(demoId),
          name: data.name,
        }
        setCompanyData(newCompany)
        localStorage.setItem('talentmatch_company', JSON.stringify(newCompany))
      }

      return { success: true }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setCandidateData(null)
    setCompanyData(null)
    localStorage.removeItem('talentmatch_user')
    localStorage.removeItem('talentmatch_user_type')
    localStorage.removeItem('talentmatch_candidate')
    localStorage.removeItem('talentmatch_company')
    deleteCookie('talentmatch_user')
  }

  const updateCandidate = (data: Partial<Candidate>) => {
    if (!candidateData) return
    const updated = { ...candidateData, ...data }
    setCandidateData(updated)
    localStorage.setItem('talentmatch_candidate', JSON.stringify(updated))
  }

  const updateCompany = (data: Partial<Company>) => {
    if (!companyData) return
    const updated = { ...companyData, ...data }
    setCompanyData(updated)
    localStorage.setItem('talentmatch_company', JSON.stringify(updated))
  }

  const value = useMemo(() => ({
    user,
    company: companyData,
    candidate: candidateData,
    isLoading,
    login,
    register,
    logout,
    updateCandidate,
    updateCompany,
  }), [user, companyData, candidateData, isLoading])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
