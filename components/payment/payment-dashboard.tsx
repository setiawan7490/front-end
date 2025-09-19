"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PaymentHistory } from "./payment-history"
import { InvoiceGenerator } from "./invoice-generator"
import { PaymentStats } from "./payment-stats"
import { CreditCard, DollarSign, TrendingUp, Clock, CheckCircle, AlertCircle, Plus, Download, Send } from "lucide-react"

interface PaymentSummary {
  totalEarnings: number
  pendingPayments: number
  completedPayments: number
  thisMonth: number
  lastMonth: number
  growthRate: number
}

const mockPaymentSummary: PaymentSummary = {
  totalEarnings: 12500000,
  pendingPayments: 2750000,
  completedPayments: 9750000,
  thisMonth: 3200000,
  lastMonth: 2800000,
  growthRate: 14.3,
}

interface RecentTransaction {
  id: string
  client: string
  amount: number
  status: "paid" | "pending" | "overdue"
  date: string
  service: string
  invoiceNumber: string
}

const mockRecentTransactions: RecentTransaction[] = [
  {
    id: "1",
    client: "Sarah Wijaya",
    amount: 450000,
    status: "paid",
    date: "2024-01-15",
    service: "Konsultasi Hukum Ketenagakerjaan",
    invoiceNumber: "INV-2024-001",
  },
  {
    id: "2",
    client: "PT. Maju Jaya",
    amount: 1200000,
    status: "pending",
    date: "2024-01-14",
    service: "Pendirian CV",
    invoiceNumber: "INV-2024-002",
  },
  {
    id: "3",
    client: "Ahmad Rizki",
    amount: 750000,
    status: "paid",
    date: "2024-01-12",
    service: "Konsultasi Perceraian",
    invoiceNumber: "INV-2024-003",
  },
  {
    id: "4",
    client: "Maria Sari",
    amount: 350000,
    status: "overdue",
    date: "2024-01-08",
    service: "Konsultasi Hukum Properti",
    invoiceNumber: "INV-2024-004",
  },
]

export function PaymentDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "paid":
        return "Dibayar"
      case "pending":
        return "Menunggu"
      case "overdue":
        return "Terlambat"
      default:
        return status
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-600" />
      case "overdue":
        return <AlertCircle className="w-4 h-4 text-red-600" />
      default:
        return null
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pembayaran</h1>
          <p className="text-muted-foreground mt-1">Kelola pembayaran dan invoice konsultasi</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Buat Invoice
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transaksi</TabsTrigger>
          <TabsTrigger value="invoices">Invoice</TabsTrigger>
          <TabsTrigger value="analytics">Analitik</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Payment Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Pendapatan</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Rp {mockPaymentSummary.totalEarnings.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Semua waktu</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Bulan Ini</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Rp {mockPaymentSummary.thisMonth.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+{mockPaymentSummary.growthRate}% dari bulan lalu</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Menunggu Pembayaran</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Rp {mockPaymentSummary.pendingPayments.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">3 invoice pending</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sudah Dibayar</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Rp {mockPaymentSummary.completedPayments.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">15 transaksi selesai</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Transaksi Terbaru</CardTitle>
              <CardDescription>Pembayaran dan invoice terbaru dari klien</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(transaction.status)}
                        <div>
                          <p className="font-medium">{transaction.client}</p>
                          <p className="text-sm text-muted-foreground">{transaction.service}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold">Rp {transaction.amount.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{transaction.invoiceNumber}</p>
                      </div>
                      <Badge className={getStatusColor(transaction.status)}>{getStatusText(transaction.status)}</Badge>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Download className="w-3 h-3" />
                        </Button>
                        {transaction.status === "pending" && (
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <Send className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <CreditCard className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Buat Invoice Baru</h3>
                <p className="text-sm text-muted-foreground mb-4">Buat invoice untuk konsultasi yang telah selesai</p>
                <Button className="bg-primary hover:bg-primary/90">Buat Invoice</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Lihat Laporan</h3>
                <p className="text-sm text-muted-foreground mb-4">Analisis pendapatan dan tren pembayaran</p>
                <Button variant="outline" className="bg-transparent">
                  Lihat Laporan
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <Send className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Kirim Reminder</h3>
                <p className="text-sm text-muted-foreground mb-4">Kirim pengingat untuk pembayaran yang tertunda</p>
                <Button variant="outline" className="bg-transparent">
                  Kirim Reminder
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions">
          <PaymentHistory />
        </TabsContent>

        <TabsContent value="invoices">
          <InvoiceGenerator />
        </TabsContent>

        <TabsContent value="analytics">
          <PaymentStats />
        </TabsContent>
      </Tabs>
    </div>
  )
}
