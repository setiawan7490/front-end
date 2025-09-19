import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, Users, DollarSign, Calendar, FileText } from "lucide-react"

const getUserRole = (): "lawyer" | "client" => {
  return "lawyer" // This would come from your auth system
}

export default function AnalyticsPage() {
  const userRole = getUserRole()

  const monthlyStats = [
    { month: "Jul", clients: 8, revenue: 12.5, cases: 15 },
    { month: "Agu", clients: 12, revenue: 18.2, cases: 22 },
    { month: "Sep", clients: 15, revenue: 22.8, cases: 28 },
    { month: "Okt", clients: 18, revenue: 28.5, cases: 35 },
    { month: "Nov", clients: 22, revenue: 32.1, cases: 42 },
    { month: "Des", clients: 25, revenue: 38.7, cases: 48 },
  ]

  const casesByCategory = [
    { category: "Hukum Bisnis", cases: 45, percentage: 35 },
    { category: "Hukum Keluarga", cases: 32, percentage: 25 },
    { category: "Hukum Pidana", cases: 28, percentage: 22 },
    { category: "Hukum Perdata", cases: 23, percentage: 18 },
  ]

  return (
    <MainLayout userRole={userRole}>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Analisis performa dan statistik praktik hukum</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Rp 38.7M</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+20.5%</span> dari bulan lalu
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12%</span> dari bulan lalu
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cases Completed</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+8%</span> dari bulan lalu
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Case Duration</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">28 hari</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600">+2 hari</span> dari bulan lalu
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Growth */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Pertumbuhan Bulanan
              </CardTitle>
              <CardDescription>Revenue dan jumlah klien 6 bulan terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyStats.map((stat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{stat.month} 2024</span>
                      <div className="flex gap-4">
                        <span>{stat.clients} klien</span>
                        <span className="font-medium">Rp {stat.revenue}M</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(stat.clients / 25) * 100}%` }}
                        />
                      </div>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(stat.revenue / 40) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cases by Category */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Kasus per Kategori
              </CardTitle>
              <CardDescription>Distribusi kasus berdasarkan bidang hukum</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {casesByCategory.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{category.category}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{category.cases} kasus</span>
                      <span className="text-xs text-muted-foreground">({category.percentage}%)</span>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Performance Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Insights & Rekomendasi</CardTitle>
            <CardDescription>Analisis performa dan saran untuk meningkatkan praktik</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                <h4 className="font-medium text-green-800 mb-2">📈 Performa Baik</h4>
                <p className="text-sm text-green-700">
                  Revenue meningkat 20.5% bulan ini. Klien baru bertambah 12% dengan tingkat kepuasan tinggi.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                <h4 className="font-medium text-yellow-800 mb-2">⚠️ Perhatian</h4>
                <p className="text-sm text-yellow-700">
                  Durasi penyelesaian kasus meningkat 2 hari. Pertimbangkan optimasi workflow.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <h4 className="font-medium text-blue-800 mb-2">💡 Rekomendasi</h4>
                <p className="text-sm text-blue-700">
                  Fokus pada hukum bisnis (35% kasus) untuk meningkatkan spesialisasi dan tarif.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                <h4 className="font-medium text-purple-800 mb-2">🎯 Target</h4>
                <p className="text-sm text-purple-700">
                  Target 50 klien aktif dan Rp 45M revenue untuk bulan depan terlihat realistis.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
