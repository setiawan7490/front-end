"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, MessageCircle, CreditCard, FileText, Clock, CheckCircle, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface Notification {
  id: string
  type: "message" | "payment" | "document" | "system"
  title: string
  description: string
  time: string
  isRead: boolean
  priority: "low" | "medium" | "high"
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "message",
    title: "Pesan baru dari Sarah Wijaya",
    description: "Terima kasih atas penjelasannya, saya akan siapkan dokumen yang diminta",
    time: "5 menit lalu",
    isRead: false,
    priority: "high",
  },
  {
    id: "2",
    type: "payment",
    title: "Pembayaran diterima",
    description: "Invoice INV-2024-001 telah dibayar oleh Ahmad Rizki sebesar Rp 750.000",
    time: "1 jam lalu",
    isRead: false,
    priority: "medium",
  },
  {
    id: "3",
    type: "document",
    title: "Dokumen baru diunggah",
    description: "PT. Maju Jaya mengunggah Akta Pendirian Perusahaan",
    time: "2 jam lalu",
    isRead: true,
    priority: "medium",
  },
  {
    id: "4",
    type: "system",
    title: "Reminder: Konsultasi dalam 15 menit",
    description: "Konsultasi dengan Maria Sari akan dimulai pukul 14:00",
    time: "3 jam lalu",
    isRead: true,
    priority: "high",
  },
]

export function NotificationCenter() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [activeTab, setActiveTab] = useState("all")

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, isRead: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, isRead: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const filteredNotifications = notifications.filter((notif) => {
    if (activeTab === "all") return true
    if (activeTab === "unread") return !notif.isRead
    return notif.type === activeTab
  })

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "message":
        return <MessageCircle className="w-5 h-5 text-blue-500" />
      case "payment":
        return <CreditCard className="w-5 h-5 text-green-500" />
      case "document":
        return <FileText className="w-5 h-5 text-purple-500" />
      case "system":
        return <Bell className="w-5 h-5 text-orange-500" />
      default:
        return <Bell className="w-5 h-5 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-red-500"
      case "medium":
        return "border-l-yellow-500"
      case "low":
        return "border-l-green-500"
      default:
        return "border-l-gray-300"
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifikasi</h1>
          <p className="text-muted-foreground mt-1">Kelola semua notifikasi dan pemberitahuan penting</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={markAllAsRead} className="bg-transparent">
            <CheckCircle className="w-4 h-4 mr-2" />
            Tandai Semua Dibaca
          </Button>
          {unreadCount > 0 && <Badge className="bg-primary text-primary-foreground">{unreadCount} belum dibaca</Badge>}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">Semua</TabsTrigger>
          <TabsTrigger value="unread">Belum Dibaca</TabsTrigger>
          <TabsTrigger value="message">Pesan</TabsTrigger>
          <TabsTrigger value="payment">Pembayaran</TabsTrigger>
          <TabsTrigger value="document">Dokumen</TabsTrigger>
          <TabsTrigger value="system">Sistem</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Tidak ada notifikasi</h3>
                <p className="text-muted-foreground">
                  {activeTab === "unread" ? "Semua notifikasi sudah dibaca" : "Belum ada notifikasi untuk kategori ini"}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={cn(
                    "border-l-4 transition-all hover:shadow-md",
                    getPriorityColor(notification.priority),
                    !notification.isRead && "bg-muted/30",
                  )}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className={cn("font-medium text-sm", !notification.isRead && "font-semibold")}>
                            {notification.title}
                          </h3>
                          <div className="flex items-center gap-2 ml-4">
                            {!notification.isRead && <div className="w-2 h-2 bg-primary rounded-full" />}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteNotification(notification.id)}
                              className="h-6 w-6 p-0 hover:bg-destructive hover:text-destructive-foreground"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-2">{notification.description}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {notification.time}
                          </div>

                          {!notification.isRead && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                              className="bg-transparent text-xs"
                            >
                              Tandai Dibaca
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
