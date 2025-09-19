"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Download, Eye, Send, MoreVertical } from "lucide-react"
import { cn } from "@/lib/utils"

interface Transaction {
  id: string
  invoiceNumber: string
  client: string
  amount: number
  status: "paid" | "pending" | "overdue" | "cancelled"
  date: string
  dueDate: string
  service: string
  paymentMethod?: string
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    client: "Sarah Wijaya",
    amount: 450000,
    status: "paid",
    date: "2024-01-15",
    dueDate: "2024-01-22",
    service: "Konsultasi Hukum Ketenagakerjaan",
    paymentMethod: "Bank Transfer",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-002",
    client: "PT. Maju Jaya",
    amount: 1200000,
    status: "pending",
    date: "2024-01-14",
    dueDate: "2024-01-21",
    service: "Pendirian CV",
  },
  {
    id: "3",
    invoiceNumber: "INV-2024-003",
    client: "Ahmad Rizki",
    amount: 750000,
    status: "paid",
    date: "2024-01-12",
    dueDate: "2024-01-19",
    service: "Konsultasi Perceraian",
    paymentMethod: "E-Wallet",
  },
  {
    id: "4",
    invoiceNumber: "INV-2024-004",
    client: "Maria Sari",
    amount: 350000,
    status: "overdue",
    date: "2024-01-08",
    dueDate: "2024-01-15",
    service: "Konsultasi Hukum Properti",
  },
  {
    id: "5",
    invoiceNumber: "INV-2024-005",
    client: "Budi Santoso",
    amount: 525000,
    status: "paid",
    date: "2024-01-05",
    dueDate: "2024-01-12",
    service: "Jual Beli Properti",
    paymentMethod: "Bank Transfer",
  },
]

export function PaymentHistory() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")

  const filteredTransactions = mockTransactions.filter((transaction) => {
    const matchesSearch =
      transaction.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.service.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      case "cancelled":
        return "bg-gray-100 text-gray-800"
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
      case "cancelled":
        return "Dibatalkan"
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari invoice, klien, atau layanan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="paid">Dibayar</SelectItem>
                  <SelectItem value="pending">Menunggu</SelectItem>
                  <SelectItem value="overdue">Terlambat</SelectItem>
                  <SelectItem value="cancelled">Dibatalkan</SelectItem>
                </SelectContent>
              </Select>

              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Periode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua</SelectItem>
                  <SelectItem value="today">Hari Ini</SelectItem>
                  <SelectItem value="week">Minggu Ini</SelectItem>
                  <SelectItem value="month">Bulan Ini</SelectItem>
                  <SelectItem value="year">Tahun Ini</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="bg-transparent">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Riwayat Transaksi</CardTitle>
          <CardDescription>Daftar semua transaksi dan pembayaran</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold">{transaction.invoiceNumber}</h3>
                      <Badge className={cn("text-xs", getStatusColor(transaction.status))}>
                        {getStatusText(transaction.status)}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Klien:</span> {transaction.client}
                      </div>
                      <div>
                        <span className="font-medium">Layanan:</span> {transaction.service}
                      </div>
                      <div>
                        <span className="font-medium">Jatuh Tempo:</span>{" "}
                        {new Date(transaction.dueDate).toLocaleDateString("id-ID")}
                      </div>
                    </div>

                    {transaction.paymentMethod && (
                      <div className="text-sm text-muted-foreground mt-1">
                        <span className="font-medium">Metode:</span> {transaction.paymentMethod}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-lg font-bold">Rp {transaction.amount.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(transaction.date).toLocaleDateString("id-ID")}
                      </div>
                    </div>

                    <div className="flex gap-1">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Eye className="w-3 h-3" />
                      </Button>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Download className="w-3 h-3" />
                      </Button>
                      {transaction.status === "pending" && (
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Send className="w-3 h-3" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
