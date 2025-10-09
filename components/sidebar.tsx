"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Home,
  MessageCircle,
  Activity,
  Search,
  User,
  FileText,
  Settings,
  CreditCard,
  Bell,
  Users,
  Calendar,
  BarChart3,
  BookOpen,
} from "lucide-react"
import { ScalesIcon } from "./icons/scales-icon"

const lawyerNavigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Consultations", href: "/chat", icon: MessageCircle },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "Documents", href: "/documents", icon: FileText },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Payment", href: "/payment", icon: CreditCard },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
]

const clientNavigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Chat", href: "/chat", icon: MessageCircle },
  { name: "Search Lawyers", href: "/search", icon: Search },
  { name: "My Cases", href: "/cases", icon: BookOpen },
  { name: "Documents", href: "/documents", icon: FileText },
  { name: "Activity", href: "/activity", icon: Activity },
  { name: "Payment", href: "/payment", icon: CreditCard },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
]

interface SidebarProps {
  userRole?: "lawyer" | "client"
}

export function Sidebar({ userRole = "lawyer" }: SidebarProps) {
  const pathname = usePathname()
  const navigation = userRole === "lawyer" ? lawyerNavigation : clientNavigation

  return (
    <div className="flex h-screen w-64 flex-col bg-sidebar border-r border-sidebar-border">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <ScalesIcon className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-sidebar-foreground">
            {userRole === "lawyer" ? "MyAdvokat" : "LegalConsult"}
          </span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-medium">{userRole === "lawyer" ? "AD" : "JD"}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-accent-foreground truncate">
              {userRole === "lawyer" ? "Ahmad Darmawan" : "John Doe"}
            </p>
            <p className="text-xs text-sidebar-accent-foreground/70 truncate">
              {userRole === "lawyer" ? "Pengacara Senior" : "Klien"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
