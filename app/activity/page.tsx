import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, FileText, Calendar, CreditCard, User, Clock } from "lucide-react"

const getUserRole = (): "lawyer" | "client" => {
  return "client" // This would come from your auth system
}

export default function ActivityPage() {
  const userRole = getUserRole()

  const activities = [
    {
      id: 1,
      type: "message",
      title: "Pesan baru dari Ahmad Darmawan",
      description: "Dokumen kontrak sudah saya review, ada beberapa poin yang perlu direvisi",
      time: "2 menit yang lalu",
      icon: MessageCircle,
      status: "new",
    },
    {
      id: 2,
      type: "document",
      title: "Dokumen berhasil diupload",
      description: "Kontrak_Kerja_Final.pdf telah berhasil diupload ke sistem",
      time: "1 jam yang lalu",
      icon: FileText,
      status: "completed",
    },
    {
      id: 3,
      type: "payment",
      title: "Pembayaran berhasil",
      description: "Pembayaran konsultasi sebesar Rp 500.000 telah berhasil diproses",
      time: "3 jam yang lalu",
      icon: CreditCard,
      status: "completed",
    },
    {
      id: 4,
      type: "appointment",
      title: "Meeting dijadwalkan",
      description: "Video call dengan Dr. Siti Nurhaliza pada 15 Des 2024, 14:00 WIB",
      time: "1 hari yang lalu",
      icon: Calendar,
      status: "scheduled",
    },
    {
      id: 5,
      type: "profile",
      title: "Profil diperbarui",
      description: "Informasi kontak dan alamat telah diperbarui",
      time: "2 hari yang lalu",
      icon: User,
      status: "completed",
    },
  ]

  return (
    <MainLayout userRole={userRole}>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Riwayat Aktivitas</h1>
          <p className="text-muted-foreground mt-1">Pantau semua aktivitas dan update terbaru</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Aktivitas Terbaru
            </CardTitle>
            <CardDescription>Semua aktivitas dalam 7 hari terakhir</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <activity.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-sm">{activity.title}</h3>
                    <Badge
                      variant={
                        activity.status === "new"
                          ? "default"
                          : activity.status === "completed"
                            ? "secondary"
                            : "outline"
                      }
                      className="text-xs"
                    >
                      {activity.status === "new" ? "Baru" : activity.status === "completed" ? "Selesai" : "Terjadwal"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
