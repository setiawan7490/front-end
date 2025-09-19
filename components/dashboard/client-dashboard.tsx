import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Search, FileText, Clock, Calendar, Star, CheckCircle } from "lucide-react"

export function ClientDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Klien</h1>
          <p className="text-muted-foreground mt-1">Kelola konsultasi hukum Anda dengan mudah</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Search className="w-4 h-4 mr-2" />
          Cari Pengacara
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Konsultasi Aktif</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">2 menunggu respon</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Kasus Selesai</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Berhasil diselesaikan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dokumen</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">Dokumen tersimpan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rating Diberikan</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8</div>
            <p className="text-xs text-muted-foreground">Rata-rata rating</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Consultations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Konsultasi Aktif
            </CardTitle>
            <CardDescription>Konsultasi yang sedang berjalan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                lawyer: "Ahmad Darmawan, S.H.",
                case: "Sengketa Kontrak Kerja",
                status: "waiting",
                lastMessage: "Menunggu dokumen tambahan",
              },
              {
                lawyer: "Dr. Siti Nurhaliza, S.H., M.H.",
                case: "Konsultasi Warisan",
                status: "active",
                lastMessage: "Sedang review dokumen",
              },
              {
                lawyer: "Budi Prasetyo, S.H.",
                case: "Pendirian PT",
                status: "completed",
                lastMessage: "Proses selesai",
              },
            ].map((consultation, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex-1">
                  <p className="font-medium text-sm">{consultation.lawyer}</p>
                  <p className="text-xs text-muted-foreground">{consultation.case}</p>
                  <p className="text-xs text-muted-foreground mt-1">{consultation.lastMessage}</p>
                </div>
                <Badge
                  variant={
                    consultation.status === "waiting"
                      ? "outline"
                      : consultation.status === "active"
                        ? "default"
                        : "secondary"
                  }
                  className="text-xs"
                >
                  {consultation.status === "waiting"
                    ? "Menunggu"
                    : consultation.status === "active"
                      ? "Aktif"
                      : "Selesai"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Aksi Cepat
            </CardTitle>
            <CardDescription>Fitur yang sering digunakan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
              <Search className="w-4 h-4 mr-2" />
              Cari Pengacara Spesialis
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              Mulai Konsultasi Baru
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
              <FileText className="w-4 h-4 mr-2" />
              Upload Dokumen Kasus
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Jadwalkan Meeting
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recommended Lawyers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5" />
            Pengacara Rekomendasi
          </CardTitle>
          <CardDescription>Pengacara terbaik sesuai kebutuhan Anda</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: "Dr. Maya Sari, S.H., M.H.",
                specialty: "Hukum Keluarga",
                rating: 4.9,
                cases: 150,
                price: "Rp 500K/jam",
              },
              {
                name: "Ahmad Wijaya, S.H.",
                specialty: "Hukum Bisnis",
                rating: 4.8,
                cases: 200,
                price: "Rp 750K/jam",
              },
              {
                name: "Siti Rahayu, S.H., M.H.",
                specialty: "Hukum Pidana",
                rating: 4.9,
                cases: 180,
                price: "Rp 600K/jam",
              },
            ].map((lawyer, index) => (
              <div key={index} className="p-4 rounded-lg bg-muted/50 space-y-2">
                <h4 className="font-medium text-sm">{lawyer.name}</h4>
                <p className="text-xs text-muted-foreground">{lawyer.specialty}</p>
                <div className="flex items-center gap-2 text-xs">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span>{lawyer.rating}</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <span>{lawyer.cases} kasus</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-primary">{lawyer.price}</span>
                  <Button size="sm" variant="outline" className="text-xs bg-transparent">
                    Konsultasi
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
