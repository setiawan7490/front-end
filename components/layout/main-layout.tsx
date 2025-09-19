import type React from "react"
import { Sidebar } from "@/components/sidebar"

interface MainLayoutProps {
  children: React.ReactNode
  userRole?: "lawyer" | "client"
}

export function MainLayout({ children, userRole = "lawyer" }: MainLayoutProps) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={userRole} />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
