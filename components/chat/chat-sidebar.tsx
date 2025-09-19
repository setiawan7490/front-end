"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Plus, MessageCircle, Clock, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatRoom {
  id: string
  clientName: string
  clientAvatar?: string
  lastMessage: string
  timestamp: string
  status: "active" | "pending" | "completed"
  unreadCount: number
  caseType: string
}

const mockChats: ChatRoom[] = [
  {
    id: "1",
    clientName: "Sarah Wijaya",
    lastMessage: "Terima kasih atas penjelasannya, saya akan siapkan dokumen yang diminta",
    timestamp: "10:30",
    status: "active",
    unreadCount: 2,
    caseType: "Sengketa Kontrak",
  },
  {
    id: "2",
    clientName: "Ahmad Rizki",
    lastMessage: "Kapan kita bisa bertemu untuk membahas pembagian harta?",
    timestamp: "09:15",
    status: "pending",
    unreadCount: 0,
    caseType: "Perceraian",
  },
  {
    id: "3",
    clientName: "PT. Maju Jaya",
    lastMessage: "Dokumen pendirian CV sudah selesai, silakan review",
    timestamp: "Kemarin",
    status: "completed",
    unreadCount: 0,
    caseType: "Pendirian Badan Usaha",
  },
  {
    id: "4",
    clientName: "Maria Sari",
    lastMessage: "Saya butuh bantuan untuk kasus warisan keluarga",
    timestamp: "2 hari lalu",
    status: "active",
    unreadCount: 1,
    caseType: "Warisan",
  },
]

export function ChatSidebar() {
  const [selectedChat, setSelectedChat] = useState("1")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredChats = mockChats.filter(
    (chat) =>
      chat.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.caseType.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <MessageCircle className="w-3 h-3 text-green-500" />
      case "pending":
        return <Clock className="w-3 h-3 text-yellow-500" />
      case "completed":
        return <CheckCircle className="w-3 h-3 text-gray-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="w-80 border-r border-border bg-card flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Konsultasi</h2>
          <Button size="sm" className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-1" />
            Baru
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari klien atau kasus..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => setSelectedChat(chat.id)}
            className={cn(
              "p-4 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors",
              selectedChat === chat.id && "bg-muted",
            )}
          >
            <div className="flex items-start gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={chat.clientAvatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {chat.clientName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium text-sm truncate">{chat.clientName}</h3>
                  <div className="flex items-center gap-1">
                    {getStatusIcon(chat.status)}
                    <span className="text-xs text-muted-foreground">{chat.timestamp}</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground truncate mb-2">{chat.lastMessage}</p>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={cn("text-xs", getStatusColor(chat.status))}>
                    {chat.caseType}
                  </Badge>

                  {chat.unreadCount > 0 && (
                    <Badge className="bg-primary text-primary-foreground text-xs min-w-[20px] h-5 flex items-center justify-center">
                      {chat.unreadCount}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
