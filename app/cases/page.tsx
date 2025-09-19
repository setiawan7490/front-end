import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Calendar, User, Plus } from "lucide-react"

const getUserRole = (): "lawyer" | "client" => {
  return "client" // This would come from your auth system
}

export default function CasesPage() {
  const userRole = getUserRole()

  const cases = [
    {
      id: 1,
      title: "Sengketa Kontrak Kerja",
      lawyer: "Ahmad Darmawan, S.H.",
      status: "active",
      startDate: "1 Des 2024",
      lastUpdate: "3 hari yang lalu",
      description: "Penyelesaian sengketa kontrak kerja dengan perusahaan PT. ABC",
      documents: 5,
      progress: 60,
    },
    {
      id: 2,
      title: "Konsultasi Warisan",
      lawyer: "Dr. Siti Nurhaliza, S.H., M.H.",
      status: "review",
      startDate: "15 Nov 2024",
      lastUpdate: "1 minggu yang lalu",
      description: "Pembagian warisan dan pengurusan surat-surat legal",
      documents: 8,
      progress: 80,
    },
    {
      id: 3,
      title: "Pendirian PT",
      lawyer: "Budi Prasetyo, S.H.",
      status: "completed",
      startDate: "1 Okt 2024",
      lastUpdate: "2 minggu yang lalu",
      description: "Pendirian PT dan pengurusan izin usaha",
      documents: 12,
      progress: 100,
    },
  ]

  return (
    <MainLayout userRole={userRole}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Kasus Saya</h1>
            <p className="text-muted-foreground mt-1">Kelola dan pantau semua kasus hukum Anda</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Kasus Baru
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {cases.map((caseItem) => (
            <Card key={caseItem.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{caseItem.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {caseItem.lawyer}
                    </CardDescription>
                  </div>
                  <Badge
                    variant={
                      caseItem.status === "active" ? "default" : caseItem.status === "review" ? "secondary" : "outline"
                    }
                  >
                    {caseItem.status === "active" ? "Aktif" : caseItem.status === "review" ? "Review" : "Selesai"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{caseItem.description}</p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>Dimulai: {caseItem.startDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span>{caseItem.documents} dokumen</span>
                    </div>
                  </div>
                  <span className="text-muted-foreground">Update: {caseItem.lastUpdate}</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span>{caseItem.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${caseItem.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm">
                    Lihat Detail
                  </Button>
                  <Button variant="outline" size="sm">
                    Chat Lawyer
                  </Button>
                  <Button variant="outline" size="sm">
                    Dokumen
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}
