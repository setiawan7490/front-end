"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, Scale } from "lucide-react"

interface RoleSwitcherProps {
  currentRole: "lawyer" | "client"
  onRoleChange: (role: "lawyer" | "client") => void
}

export function RoleSwitcher({ currentRole, onRoleChange }: RoleSwitcherProps) {
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 p-2 bg-card border rounded-lg shadow-lg">
      <Badge variant="outline" className="text-xs">
        Demo Mode
      </Badge>
      <Button
        variant={currentRole === "lawyer" ? "default" : "outline"}
        size="sm"
        onClick={() => onRoleChange("lawyer")}
        className="text-xs"
      >
        <Scale className="w-3 h-3 mr-1" />
        Lawyer
      </Button>
      <Button
        variant={currentRole === "client" ? "default" : "outline"}
        size="sm"
        onClick={() => onRoleChange("client")}
        className="text-xs"
      >
        <User className="w-3 h-3 mr-1" />
        Client
      </Button>
    </div>
  )
}
