"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Bell, Shield, CreditCard, Smartphone } from "lucide-react"

export function SettingsTabs() {
  const [activeTab, setActiveTab] = useState("account")

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="account">Akun</TabsTrigger>
        <TabsTrigger value="notifications">Notifikasi</TabsTrigger>
        <TabsTrigger value="privacy">Privasi</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
        <TabsTrigger value="preferences">Preferensi</TabsTrigger>
      </TabsList>

      <TabsContent value="account" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Informasi Akun</CardTitle>
            <CardDescription>Kelola informasi dasar akun Anda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input id="username" defaultValue="johndoe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="john.doe@legalhub.com" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentPassword">Password Saat Ini</Label>
              <Input id="currentPassword" type="password" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="newPassword">Password Baru</Label>
                <Input id="newPassword" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                <Input id="confirmPassword" type="password" />
              </div>
            </div>

            <Button className="bg-primary hover:bg-primary/90">Simpan Perubahan</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Keamanan Akun</CardTitle>
            <CardDescription>Tingkatkan keamanan akun Anda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="font-medium">Autentikasi Dua Faktor</p>
                <p className="text-sm text-muted-foreground">Tambahkan lapisan keamanan ekstra</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="font-medium">Login dengan Email</p>
                <p className="text-sm text-muted-foreground">Terima notifikasi untuk login baru</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="pt-4">
              <Button variant="outline" className="bg-transparent">
                <Shield className="w-4 h-4 mr-2" />
                Lihat Aktivitas Login
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="notifications" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Pengaturan Notifikasi
            </CardTitle>
            <CardDescription>Pilih notifikasi yang ingin Anda terima</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-medium">Konsultasi</h3>
              <div className="space-y-3">
                {[
                  { label: "Pesan baru dari klien", description: "Notifikasi saat ada pesan masuk", enabled: true },
                  {
                    label: "Konsultasi dimulai",
                    description: "Notifikasi saat konsultasi baru dimulai",
                    enabled: true,
                  },
                  {
                    label: "Pembayaran diterima",
                    description: "Notifikasi saat pembayaran berhasil",
                    enabled: true,
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch defaultChecked={item.enabled} />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Marketing</h3>
              <div className="space-y-3">
                {[
                  { label: "Newsletter", description: "Update produk dan tips hukum", enabled: false },
                  { label: "Promosi khusus", description: "Penawaran dan diskon terbaru", enabled: false },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch defaultChecked={item.enabled} />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Metode Notifikasi</CardTitle>
            <CardDescription>Pilih cara Anda ingin menerima notifikasi</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4" />
                <span className="font-medium">Push Notification</span>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                <span className="font-medium">SMS</span>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="privacy" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Pengaturan Privasi</CardTitle>
            <CardDescription>Kontrol siapa yang dapat melihat informasi Anda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-medium">Profil Publik</p>
                  <p className="text-sm text-muted-foreground">Tampilkan profil Anda di direktori advokat</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-medium">Tampilkan Rating</p>
                  <p className="text-sm text-muted-foreground">Izinkan klien melihat rating dan review</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-medium">Kontak Langsung</p>
                  <p className="text-sm text-muted-foreground">Izinkan klien menghubungi langsung</p>
                </div>
                <Switch />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Data & Privasi</CardTitle>
            <CardDescription>Kelola data pribadi Anda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="bg-transparent">
              Download Data Saya
            </Button>
            <Button
              variant="outline"
              className="bg-transparent text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              Hapus Akun
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="billing" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Informasi Billing
            </CardTitle>
            <CardDescription>Kelola metode pembayaran dan riwayat transaksi</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium">Paket Saat Ini</p>
                <Badge className="bg-primary text-primary-foreground">Professional</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Rp 299.000/bulan • Perpanjang otomatis pada 15 Jan 2024</p>
            </div>

            <div className="space-y-2">
              <Label>Tarif Konsultasi</Label>
              <div className="flex items-center gap-2">
                <Input defaultValue="150000" />
                <span className="text-sm text-muted-foreground">per jam</span>
              </div>
            </div>

            <Button className="bg-primary hover:bg-primary/90">Update Tarif</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Metode Pembayaran</CardTitle>
            <CardDescription>Kelola cara Anda menerima pembayaran</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {[
                { method: "Bank Transfer", account: "BCA - 1234567890", status: "Aktif" },
                { method: "E-Wallet", account: "GoPay - 081234567890", status: "Aktif" },
                { method: "Virtual Account", account: "VA - 1234567890123", status: "Tidak Aktif" },
              ].map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{payment.method}</p>
                    <p className="text-sm text-muted-foreground">{payment.account}</p>
                  </div>
                  <Badge variant={payment.status === "Aktif" ? "default" : "outline"}>{payment.status}</Badge>
                </div>
              ))}
            </div>

            <Button variant="outline" className="bg-transparent">
              Tambah Metode Pembayaran
            </Button>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="preferences" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Preferensi Umum</CardTitle>
            <CardDescription>Sesuaikan pengalaman menggunakan platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Bahasa</Label>
              <Select defaultValue="id">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="id">Bahasa Indonesia</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Zona Waktu</Label>
              <Select defaultValue="wib">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wib">WIB (UTC+7)</SelectItem>
                  <SelectItem value="wita">WITA (UTC+8)</SelectItem>
                  <SelectItem value="wit">WIT (UTC+9)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="font-medium">Mode Gelap</p>
                <p className="text-sm text-muted-foreground">Gunakan tema gelap untuk interface</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferensi Konsultasi</CardTitle>
            <CardDescription>Atur cara Anda menangani konsultasi</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Status Ketersediaan</Label>
              <Select defaultValue="available">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Tersedia</SelectItem>
                  <SelectItem value="busy">Sibuk</SelectItem>
                  <SelectItem value="away">Tidak Tersedia</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="font-medium">Auto-Accept Konsultasi</p>
                <p className="text-sm text-muted-foreground">Terima konsultasi baru secara otomatis</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="font-medium">Reminder Jadwal</p>
                <p className="text-sm text-muted-foreground">Kirim pengingat 15 menit sebelum konsultasi</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
