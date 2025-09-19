import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, MessageCircle, FileText, Phone, Mail, Plus } from "lucide-react"

const getUserRole = (): "lawyer" | "client" => {
  return "lawyer" // This would come from your auth system
}

export default function ClientsPage() {
  const userRole = getUserRole()

  const clients = [
    {
      id: 1,
      name: "PT. Maju Sejahtera",
      email: "contact@majusejahtera.com",
      phone: "+62 21 1234567",
      type: "Corporate",
      status: "active",
      cases: 3,
      lastContact: "2 hari yang lalu",
      totalBilling: "Rp 15.5M",
    },
    {
      id: 2,
      name: "Sarah Wijaya",
      email: "sarah.wijaya@email.com",
      phone: "+62 812 3456789",
      type: "Individual",
      status: "active",
      cases: 1,
      lastContact: "1 minggu yang lalu",
      totalBilling: "Rp 2.5M",
    },
    {
      id: 3,
      name: "Ahmad Rizki",
      email: "ahmad.rizki@email.com",
      phone: "+62 813 9876543",
      type: "Individual",
      status: "completed",
      cases: 2,
      lastContact: "1 bulan yang lalu",
      totalBilling: "Rp 8.2M",
    },
    {
      id: 4,
      name: "CV. Berkah Jaya",
      email: "info@berkahjaya.co.id",
      phone: "+62 22 7654321",
      type: "Corporate",
      status: "consultation",
      cases: 1,
      lastContact: "3 hari yang lalu",
      totalBilling: "Rp 1.8M",
    },
  ]

  return (
    <MainLayout userRole={userRole}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Klien</h1>
            <p className="text-muted-foreground mt-1">Kelola informasi dan komunikasi dengan klien</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Klien
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Cari klien..." className="pl-10" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client) => (
            <Card key={client.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{client.name}</CardTitle>
                    <CardDescription>{client.type}</CardDescription>
                  </div>
                  <Badge
                    variant={
                      client.status === "active"
                        ? "default"
                        : client.status === "consultation"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {client.status === "active" ? "Aktif" : client.status === "consultation" ? "Konsultasi" : "Selesai"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="truncate">{client.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{client.phone}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Kasus</p>
                    <p className="font-medium">{client.cases}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Billing</p>
                    <p className="font-medium">{client.totalBilling}</p>
                  </div>
                </div>

                <div className="text-sm">
                  <p className="text-muted-foreground">Kontak terakhir</p>
                  <p>{client.lastContact}</p>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Chat
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <FileText className="w-4 h-4 mr-1" />
                    Kasus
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
