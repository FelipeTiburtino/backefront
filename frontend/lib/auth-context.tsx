'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

interface User {
  id: number
  nome: string
  email: string
  tipo: 'company' | 'candidate'
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>
  logout: () => void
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
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('talentmatch_user')
    if (saved) setUser(JSON.parse(saved))
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      const res = await fetch(`${API_URL}/usuarios/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha: password }),
      })

      if (!res.ok) throw new Error('Email ou senha inválidos')

      const data = await res.json()
      const isCompany = email.includes('empresa') || email.includes('company') || email.includes('@tech')

      const loggedUser: User = {
        id: data.id,
        nome: data.nome,
        email: data.email,
        tipo: isCompany ? 'company' : 'candidate',
      }

      setUser(loggedUser)
      localStorage.setItem('talentmatch_user', JSON.stringify(loggedUser))
      return { success: true }
    } catch (err: unknown) {
      return { success: false, error: err instanceof Error ? err.message : 'Erro ao fazer login.' }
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
        body: JSON.stringify({ nome: data.name, email: data.email, senha: data.password }),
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
      return { success: true }
    } catch (err: unknown) {
      return { success: false, error: err instanceof Error ? err.message : 'Erro ao criar conta.' }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('talentmatch_user')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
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