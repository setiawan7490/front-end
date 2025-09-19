"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Send, Paperclip, Phone, Video, MoreVertical, FileText, Download, Clock, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  sender: "lawyer" | "client"
  content: string
  timestamp: string
  type: "text" | "file" | "system"
  fileName?: string
  fileSize?: string
  status?: "sent" | "delivered" | "read"
}

const mockMessages: Message[] = [
  {
    id: "1",
    sender: "system",
    content: "Konsultasi dimulai - Kasus: Sengketa Kontrak Kerja",
    timestamp: "09:00",
    type: "system",
  },
  {
    id: "2",
    sender: "client",
    content:
      "Selamat pagi Pak, saya Sarah. Saya mengalami masalah dengan kontrak kerja di perusahaan saya. Perusahaan ingin mengubah terms tanpa persetujuan saya.",
    timestamp: "09:05",
    type: "text",
    status: "read",
  },
  {
    id: "3",
    sender: "lawyer",
    content:
      "Selamat pagi Bu Sarah. Saya akan membantu menyelesaikan masalah kontrak kerja Anda. Bisakah Anda kirimkan salinan kontrak yang dimaksud?",
    timestamp: "09:07",
    type: "text",
    status: "read",
  },
  {
    id: "4",
    sender: "client",
    content: "Kontrak_Kerja_Sarah_Wijaya.pdf",
    timestamp: "09:10",
    type: "file",
    fileName: "Kontrak_Kerja_Sarah_Wijaya.pdf",
    fileSize: "2.4 MB",
    status: "read",
  },
  {
    id: "5",
    sender: "lawyer",
    content:
      "Terima kasih. Setelah saya review, ada beberapa klausul yang memang bermasalah. Perusahaan tidak bisa mengubah terms secara sepihak tanpa persetujuan tertulis dari karyawan.",
    timestamp: "10:15",
    type: "text",
    status: "delivered",
  },
  {
    id: "6",
    sender: "client",
    content: "Terima kasih atas penjelasannya, saya akan siapkan dokumen yang diminta",
    timestamp: "10:30",
    type: "text",
    status: "sent",
  },
]

export function ChatInterface() {
  const [message, setMessage] = useState("")
  const [messages] = useState<Message[]>(mockMessages)

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle sending message
      setMessage("")
    }
  }

  const getMessageStatus = (status?: string) => {
    switch (status) {
      case "sent":
        return <Clock className="w-3 h-3 text-muted-foreground" />
      case "delivered":
        return <CheckCircle2 className="w-3 h-3 text-muted-foreground" />
      case "read":
        return <CheckCircle2 className="w-3 h-3 text-primary" />
      default:
        return null
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-border bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-primary text-primary-foreground">SW</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">Sarah Wijaya</h3>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs bg-green-100 text-green-800">
                  Sengketa Kontrak
                </Badge>
                <span className="text-xs text-muted-foreground">Online</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          if (msg.type === "system") {
            return (
              <div key={msg.id} className="flex justify-center">
                <div className="bg-muted px-3 py-1 rounded-full text-xs text-muted-foreground">{msg.content}</div>
              </div>
            )
          }

          const isLawyer = msg.sender === "lawyer"

          return (
            <div key={msg.id} className={cn("flex gap-3", isLawyer ? "justify-end" : "justify-start")}>
              {!isLawyer && (
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-muted text-muted-foreground text-xs">SW</AvatarFallback>
                </Avatar>
              )}

              <div className={cn("max-w-[70%]", isLawyer && "order-first")}>
                {msg.type === "file" ? (
                  <Card className={cn("p-3", isLawyer ? "bg-primary text-primary-foreground" : "bg-muted")}>
                    <CardContent className="p-0">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center",
                            isLawyer ? "bg-primary-foreground/20" : "bg-background",
                          )}
                        >
                          <FileText
                            className={cn("w-5 h-5", isLawyer ? "text-primary-foreground" : "text-muted-foreground")}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={cn(
                              "text-sm font-medium truncate",
                              isLawyer ? "text-primary-foreground" : "text-foreground",
                            )}
                          >
                            {msg.fileName}
                          </p>
                          <p
                            className={cn("text-xs", isLawyer ? "text-primary-foreground/70" : "text-muted-foreground")}
                          >
                            {msg.fileSize}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className={cn(
                            "h-8 w-8 p-0",
                            isLawyer
                              ? "hover:bg-primary-foreground/20 text-primary-foreground"
                              : "hover:bg-muted text-muted-foreground",
                          )}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div
                    className={cn(
                      "px-4 py-2 rounded-2xl text-sm",
                      isLawyer
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-muted text-foreground rounded-bl-md",
                    )}
                  >
                    {msg.content}
                  </div>
                )}

                <div
                  className={cn(
                    "flex items-center gap-1 mt-1 text-xs text-muted-foreground",
                    isLawyer ? "justify-end" : "justify-start",
                  )}
                >
                  <span>{msg.timestamp}</span>
                  {isLawyer && getMessageStatus(msg.status)}
                </div>
              </div>

              {isLawyer && (
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">JD</AvatarFallback>
                </Avatar>
              )}
            </div>
          )
        })}
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex items-end gap-2">
          <Button variant="outline" size="sm" className="shrink-0 bg-transparent">
            <Paperclip className="w-4 h-4" />
          </Button>

          <div className="flex-1">
            <Input
              placeholder="Ketik pesan Anda..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="resize-none"
            />
          </div>

          <Button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="shrink-0 bg-primary hover:bg-primary/90"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span>Tekan Enter untuk mengirim</span>
          <span>Konsultasi aktif - Rp 150.000/jam</span>
        </div>
      </div>
    </div>
  )
}
