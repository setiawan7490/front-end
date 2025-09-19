"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, MapPin, Star, Clock, Users, FileText, MessageCircle, Briefcase } from "lucide-react"
import { cn } from "@/lib/utils"

interface Lawyer {
  id: string
  name: string
  title: string
  specializations: string[]
  location: string
  rating: number
  reviewCount: number
  experience: number
  hourlyRate: number
  avatar?: string
  isOnline: boolean
  responseTime: string
}

interface LegalCase {
  id: string
  title: string
  category: string
  description: string
  lawyer: string
  status: "open" | "in-progress" | "closed"
  date: string
  tags: string[]
}

const mockLawyers: Lawyer[] = [
  {
    id: "1",
    name: "Dr. Sarah Wijaya, S.H., M.H.",
    title: "Senior Partner",
    specializations: ["Hukum Pidana", "Hukum Perdata", "Hukum Keluarga"],
    location: "Jakarta Selatan",
    rating: 4.9,
    reviewCount: 127,
    experience: 15,
    hourlyRate: 200000,
    isOnline: true,
    responseTime: "< 1 jam",
  },
  {
    id: "2",
    name: "Ahmad Rizki, S.H.",
    title: "Associate Lawyer",
    specializations: ["Hukum Bisnis", "Hukum Kontrak", "Pendirian PT/CV"],
    location: "Jakarta Pusat",
    rating: 4.7,
    reviewCount: 89,
    experience: 8,
    hourlyRate: 150000,
    isOnline: false,
    responseTime: "2-4 jam",
  },
  {
    id: "3",
    name: "Maria Sari, S.H., M.H.",
    title: "Legal Consultant",
    specializations: ["Hukum Properti", "Hukum Tanah", "Sengketa Tanah"],
    location: "Bekasi",
    rating: 4.8,
    reviewCount: 156,
    experience: 12,
    hourlyRate: 175000,
    isOnline: true,
    responseTime: "< 30 menit",
  },
]

const mockCases: LegalCase[] = [
  {
    id: "1",
    title: "Sengketa Kontrak Kerja dengan Perusahaan",
    category: "Hukum Ketenagakerjaan",
    description: "Perusahaan mengubah terms kontrak tanpa persetujuan karyawan",
    lawyer: "Dr. Sarah Wijaya",
    status: "in-progress",
    date: "2 hari lalu",
    tags: ["Kontrak", "Ketenagakerjaan", "Sengketa"],
  },
  {
    id: "2",
    title: "Pendirian CV untuk Usaha Kuliner",
    category: "Hukum Bisnis",
    description: "Bantuan pendirian CV dan perizinan usaha kuliner",
    lawyer: "Ahmad Rizki",
    status: "closed",
    date: "1 minggu lalu",
    tags: ["Pendirian CV", "Perizinan", "Kuliner"],
  },
  {
    id: "3",
    title: "Sengketa Warisan Keluarga",
    category: "Hukum Keluarga",
    description: "Pembagian harta warisan yang tidak sesuai dengan wasiat",
    lawyer: "Dr. Sarah Wijaya",
    status: "open",
    date: "3 hari lalu",
    tags: ["Warisan", "Keluarga", "Wasiat"],
  },
]

export function SearchInterface() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLocation, setSelectedLocation] = useState("all")
  const [activeTab, setActiveTab] = useState("lawyers")

  const filteredLawyers = mockLawyers.filter((lawyer) => {
    const matchesQuery =
      lawyer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lawyer.specializations.some((spec) => spec.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesLocation = selectedLocation === "all" || lawyer.location.includes(selectedLocation)
    return matchesQuery && matchesLocation
  })

  const filteredCases = mockCases.filter((case_) => {
    const matchesQuery =
      case_.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      case_.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      case_.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || case_.category === selectedCategory
    return matchesQuery && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "open":
        return "Terbuka"
      case "in-progress":
        return "Berlangsung"
      case "closed":
        return "Selesai"
      default:
        return status
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Pencarian</h1>
        <p className="text-muted-foreground mt-1">Temukan advokat terbaik dan kasus serupa untuk referensi</p>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari advokat, spesialisasi, atau kasus..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex gap-2">
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Lokasi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Lokasi</SelectItem>
                  <SelectItem value="Jakarta">Jakarta</SelectItem>
                  <SelectItem value="Bekasi">Bekasi</SelectItem>
                  <SelectItem value="Tangerang">Tangerang</SelectItem>
                  <SelectItem value="Depok">Depok</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kategori</SelectItem>
                  <SelectItem value="Hukum Pidana">Hukum Pidana</SelectItem>
                  <SelectItem value="Hukum Perdata">Hukum Perdata</SelectItem>
                  <SelectItem value="Hukum Bisnis">Hukum Bisnis</SelectItem>
                  <SelectItem value="Hukum Keluarga">Hukum Keluarga</SelectItem>
                  <SelectItem value="Hukum Ketenagakerjaan">Hukum Ketenagakerjaan</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="icon" className="bg-transparent">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="lawyers" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Advokat ({filteredLawyers.length})
          </TabsTrigger>
          <TabsTrigger value="cases" className="flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            Kasus ({filteredCases.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lawyers" className="space-y-4">
          {filteredLawyers.map((lawyer) => (
            <Card key={lawyer.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={lawyer.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {lawyer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">{lawyer.name}</h3>
                          <p className="text-muted-foreground">{lawyer.title}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {lawyer.isOnline && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
                          <span className="text-sm text-muted-foreground">
                            {lawyer.isOnline ? "Online" : "Offline"}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {lawyer.specializations.map((spec, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {spec}
                          </Badge>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {lawyer.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500" />
                          {lawyer.rating} ({lawyer.reviewCount} review)
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {lawyer.experience} tahun
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          Respon {lawyer.responseTime}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-lg font-bold text-primary">
                            Rp {lawyer.hourlyRate.toLocaleString()}
                          </span>
                          <span className="text-sm text-muted-foreground">/jam</span>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="bg-transparent">
                            Lihat Profile
                          </Button>
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Konsultasi
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="cases" className="space-y-4">
          {filteredCases.map((case_) => (
            <Card key={case_.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{case_.title}</h3>
                    <p className="text-muted-foreground text-sm mb-2">{case_.description}</p>
                  </div>
                  <Badge className={cn("ml-4", getStatusColor(case_.status))}>{getStatusText(case_.status)}</Badge>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {case_.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {case_.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {case_.lawyer}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {case_.date}
                    </span>
                  </div>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Lihat Detail
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
