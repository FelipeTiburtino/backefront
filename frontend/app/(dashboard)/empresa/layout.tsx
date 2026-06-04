'use client'

import { AuthProvider } from '@/lib/auth-context'
import { EmpresaSidebar } from '@/components/empresa/sidebar'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'

export default function EmpresaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <SidebarProvider>
        <EmpresaSidebar />
        <SidebarInset>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </AuthProvider>
  )
}
