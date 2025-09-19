"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, DollarSign, Users, FileText, Clock } from "lucide-react"

export function PaymentStats() {
  const monthlyData = [
    { month: "Jan", revenue: 2800000, clients: 12, invoices: 15 },
    { month: "Feb", revenue: 3200000, clients: 15, invoices: 18 },
    { month: "Mar", revenue: 2900000, clients: 13, invoices: 16 },
    { month: "Apr", revenue: 3500000, clients: 18, invoices: 22 },
    { month: "May", revenue: 3800000, clients: 20, invoices: 25 },
    { month: "Jun", revenue: 4200000, clients: 22, invoices: 28 },
  ]

  const currentMonth = monthlyData[monthlyData.length - 1]
  const previousMonth = monthlyData[monthlyData.length - 2]
  const revenueGrowth = ((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue) * 100

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analitik Pembayaran</h2>
          <p className="text-muted-foreground">Analisis performa keuangan dan tren pembayaran</p>
        </div>
        <Select defaultValue="6months">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1month">1 Bulan</SelectItem>
            <SelectItem value="3months">3 Bulan</SelectItem>
            <SelectItem value="6months">6 Bulan</SelectItem>
            <SelectItem value="1year">1 Tahun</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendapatan Rata-rata</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 3.4M</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />+{revenueGrowth.toFixed(1)}% dari bulan lalu
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Klien Aktif</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMonth.clients}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />+
              {(((currentMonth.clients - previousMonth.clients) / previousMonth.clients) * 100).toFixed(1)}% dari bulan
              lalu
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Invoice Dikirim</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMonth.invoices}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />+
              {(((currentMonth.invoices - previousMonth.invoices) / previousMonth.invoices) * 100).toFixed(1)}% dari
              bulan lalu
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rata-rata Pembayaran</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5.2 hari</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingDown className="w-3 h-3 mr-1 text-green-500" />
              -0.8 hari dari bulan lalu
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Tren Pendapatan</CardTitle>
          <CardDescription>Pendapatan bulanan dalam 6 bulan terakhir</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80 flex items-center justify-center bg-muted/20 rounded-lg">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Grafik pendapatan akan ditampilkan di sini</p>
              <p className="text-sm text-muted-foreground mt-2">Integrasi dengan library chart seperti Recharts</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Metode Pembayaran Populer</CardTitle>
            <CardDescription>Distribusi metode pembayaran klien</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { method: "Bank Transfer", percentage: 65, amount: "Rp 8.1M" },
              { method: "E-Wallet", percentage: 25, amount: "Rp 3.1M" },
              { method: "Virtual Account", percentage: 10, amount: "Rp 1.2M" },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{item.method}</span>
                  <span className="font-medium">{item.amount}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground text-right">{item.percentage}%</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status Pembayaran</CardTitle>
            <CardDescription>Distribusi status invoice saat ini</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { status: "Dibayar", count: 15, color: "bg-green-500" },
              { status: "Menunggu", count: 3, color: "bg-yellow-500" },
              { status: "Terlambat", count: 1, color: "bg-red-500" },
              { status: "Draft", count: 2, color: "bg-gray-500" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-sm">{item.status}</span>
                </div>
                <span className="font-medium">{item.count} invoice</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
