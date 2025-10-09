"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, Award, BookOpen, MessageCircle } from "lucide-react"

export function ProfileTabs() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="experience">Pengalaman</TabsTrigger>
        <TabsTrigger value="reviews">Review</TabsTrigger>
        <TabsTrigger value="education">Pendidikan</TabsTrigger>
        <TabsTrigger value="edit">Edit</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Tentang Saya</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Saya adalah advokat berpengalaman dengan spesialisasi dalam hukum pidana, perdata, dan bisnis. Dengan
              pengalaman lebih dari 1945 tahun, saya telah menangani berbagai kasus kompleks dan membantu ratusan klien
              menyelesaikan masalah hukum mereka. Saya berkomitmen untuk memberikan layanan hukum terbaik dengan
              pendekatan yang profesional dan personal.
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                Spesialisasi
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { area: "Hukum Pidana", cases: 89, experience: "12 tahun" },
                { area: "Hukum Perdata", cases: 76, experience: "15 tahun" },
                { area: "Hukum Bisnis", cases: 54, experience: "10 tahun" },
                { area: "Hukum Keluarga", cases: 28, experience: "8 tahun" },
              ].map((spec, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{spec.area}</p>
                    <p className="text-sm text-muted-foreground">{spec.experience}</p>
                  </div>
                  <Badge variant="outline">{spec.cases} kasus</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Aktivitas Terbaru
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { action: "Menyelesaikan konsultasi", client: "Sarah W.", time: "2 jam lalu" },
                { action: "Menerima review 5 bintang", client: "Ahmad R.", time: "1 hari lalu" },
                { action: "Upload dokumen", client: "PT. Maju Jaya", time: "2 hari lalu" },
                { action: "Memulai kasus baru", client: "Maria S.", time: "3 hari lalu" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.client} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="experience" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Pengalaman Kerja</CardTitle>
            <CardDescription>Riwayat karir dan pengalaman profesional</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              {
                position: "Senior Partner",
                company: "Law Firm Doe & Associates",
                period: "2018 - Sekarang",
                description:
                  "Memimpin tim advokat dan menangani kasus-kasus kompleks di bidang hukum pidana dan perdata.",
              },
              {
                position: "Associate Lawyer",
                company: "Jakarta Legal Partners",
                period: "2015 - 2018",
                description: "Menangani berbagai kasus hukum bisnis dan memberikan konsultasi hukum kepada perusahaan.",
              },
              {
                position: "Junior Lawyer",
                company: "Legal Aid Foundation",
                period: "2012 - 2015",
                description: "Memberikan bantuan hukum kepada masyarakat kurang mampu dan menangani kasus pro bono.",
              },
            ].map((exp, index) => (
              <div key={index} className="border-l-2 border-primary pl-4">
                <h3 className="font-semibold">{exp.position}</h3>
                <p className="text-primary font-medium">{exp.company}</p>
                <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
                <p className="text-sm text-muted-foreground">{exp.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="reviews" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              Review Klien
            </CardTitle>
            <CardDescription>Rating: 4.9/5 dari 127 review</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                client: "Sarah Wijaya",
                rating: 5,
                comment: "Sangat profesional dan membantu. Berhasil menyelesaikan kasus saya dengan baik.",
                date: "2 hari lalu",
                case: "Sengketa Kontrak",
              },
              {
                client: "Ahmad Rizki",
                rating: 5,
                comment: "Penjelasan yang detail dan mudah dipahami. Sangat puas dengan layanannya.",
                date: "1 minggu lalu",
                case: "Perceraian",
              },
              {
                client: "PT. Maju Jaya",
                rating: 4,
                comment: "Proses pendirian CV berjalan lancar. Terima kasih atas bantuannya.",
                date: "2 minggu lalu",
                case: "Pendirian Badan Usaha",
              },
            ].map((review, index) => (
              <div key={index} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {review.client
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{review.client}</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < review.rating ? "text-yellow-500 fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-xs">
                      {review.case}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{review.date}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="education" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Pendidikan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              {
                degree: "Magister Hukum (M.H.)",
                institution: "Universitas Indonesia",
                year: "2010 - 2012",
                specialization: "Hukum Pidana",
              },
              {
                degree: "Sarjana Hukum (S.H.)",
                institution: "Universitas Gadjah Mada",
                year: "2006 - 2010",
                specialization: "Ilmu Hukum",
              },
            ].map((edu, index) => (
              <div key={index} className="border-l-2 border-primary pl-4">
                <h3 className="font-semibold">{edu.degree}</h3>
                <p className="text-primary font-medium">{edu.institution}</p>
                <p className="text-sm text-muted-foreground">{edu.year}</p>
                <p className="text-sm text-muted-foreground">{edu.specialization}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sertifikasi & Lisensi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Advokat Indonesia", issuer: "PERADI", year: "2012" },
              { name: "Mediator Bersertifikat", issuer: "Mahkamah Agung RI", year: "2015" },
              { name: "Arbitrator", issuer: "BANI", year: "2018" },
            ].map((cert, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">{cert.name}</p>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
                <Badge variant="outline">{cert.year}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="edit" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Edit Profile</CardTitle>
            <CardDescription>Perbarui informasi profil Anda</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Nama Depan</Label>
                <Input id="firstName" defaultValue="John" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nama Belakang</Label>
                <Input id="lastName" defaultValue="Doe" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Gelar</Label>
              <Input id="title" defaultValue="S.H., M.H." />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="john.doe@legalhub.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Nomor Telepon</Label>
              <Input id="phone" defaultValue="+62 812-3456-7890" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Lokasi</Label>
              <Input id="location" defaultValue="Jakarta, Indonesia" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Tentang Saya</Label>
              <Textarea
                id="bio"
                rows={4}
                defaultValue="Saya adalah advokat berpengalaman dengan spesialisasi dalam hukum pidana, perdata, dan bisnis..."
              />
            </div>

            <div className="flex gap-2">
              <Button className="bg-primary hover:bg-primary/90">Simpan Perubahan</Button>
              <Button variant="outline">Batal</Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
