import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Users, FileText, Calendar, DollarSign, BarChart3 } from "lucide-react"

export function LawyerDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Pengacara</h1>
          <p className="text-muted-foreground mt-1">Kelola klien dan kasus Anda dengan efisien</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <MessageCircle className="w-4 h-4 mr-2" />
          Konsultasi Baru
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Klien</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">+5 klien baru bulan ini</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Kasus Aktif</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">3 kasus baru minggu ini</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendapatan Bulan Ini</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 25.8M</div>
            <p className="text-xs text-muted-foreground">+18% dari bulan lalu</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rating</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.9</div>
            <p className="text-xs text-muted-foreground">Dari 127 review</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Cases */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Kasus Aktif
            </CardTitle>
            <CardDescription>Kasus yang sedang ditangani</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                client: "PT. Maju Sejahtera",
                case: "Sengketa Kontrak Bisnis",
                status: "urgent",
                deadline: "3 hari lagi",
              },
              {
                client: "Sarah Wijaya",
                case: "Perceraian & Harta Bersama",
                status: "active",
                deadline: "1 minggu lagi",
              },
              {
                client: "Ahmad Rizki",
                case: "Kasus Pidana Korupsi",
                status: "review",
                deadline: "2 minggu lagi",
              },
            ].map((caseItem, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex-1">
                  <p className="font-medium text-sm">{caseItem.client}</p>
                  <p className="text-xs text-muted-foreground">{caseItem.case}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      caseItem.status === "urgent"
                        ? "destructive"
                        : caseItem.status === "active"
                          ? "default"
                          : "secondary"
                    }
                    className="text-xs"
                  >
                    {caseItem.status === "urgent" ? "Mendesak" : caseItem.status === "active" ? "Aktif" : "Review"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{caseItem.deadline}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Jadwal Hari Ini
            </CardTitle>
            <CardDescription>Konsultasi dan meeting yang dijadwalkan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                time: "09:00",
                client: "Maria Sari",
                type: "Video Call",
                case: "Konsultasi Warisan",
              },
              {
                time: "14:00",
                client: "CV. Berkah Jaya",
                type: "Meeting",
                case: "Review Kontrak Kerjasama",
              },
              {
                time: "16:30",
                client: "Budi Santoso",
                type: "Chat",
                case: "Follow-up Kasus Pidana",
              },
            ].map((schedule, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <div className="text-sm font-mono font-medium text-primary">{schedule.time}</div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{schedule.client}</p>
                  <p className="text-xs text-muted-foreground">{schedule.case}</p>
                </div>
                <Badge variant="outline" className="text-xs">
                  {schedule.type}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
