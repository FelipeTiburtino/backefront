'use client'

import { AuthProvider } from '@/lib/auth-context'
import { CandidatoSidebar } from '@/components/candidato/sidebar'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'

export default function CandidatoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <SidebarProvider>
        <CandidatoSidebar />
        <SidebarInset>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </AuthProvider>
  )
}
