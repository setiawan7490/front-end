"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { LawyerDashboard } from "@/components/dashboard/lawyer-dashboard"
import { ClientDashboard } from "@/components/dashboard/client-dashboard"
import { RoleSwitcher } from "@/components/role-switcher"

export default function DashboardPage() {
  const [userRole, setUserRole] = useState<"lawyer" | "client">("lawyer")

  return (
    <div className="min-h-screen bg-background">
      <RoleSwitcher currentRole={userRole} onRoleChange={setUserRole} />
      <MainLayout userRole={userRole}>{userRole === "lawyer" ? <LawyerDashboard /> : <ClientDashboard />}</MainLayout>
    </div>
  )
}
