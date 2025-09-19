"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Scale,
  Building,
  Heart,
  Users,
  Home,
  Briefcase,
  Shield,
  Globe,
  Car,
  Gavel,
  FileText,
  TrendingUp,
} from "lucide-react"

interface LegalCategory {
  id: string
  name: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  lawyerCount: number
  caseCount: number
  averageRate: number
  popularTopics: string[]
  color: string
}

const legalCategories: LegalCategory[] = [
  {
    id: "criminal",
    name: "Hukum Pidana",
    description: "Penanganan kasus pidana, pembelaan tersangka, dan konsultasi hukum pidana",
    icon: Shield,
    lawyerCount: 45,
    caseCount: 234,
    averageRate: 180000,
    popularTopics: ["Pencurian", "Penipuan", "Narkoba", "Kekerasan"],
    color: "bg-red-100 text-red-800",
  },
  {
    id: "civil",
    name: "Hukum Perdata",
    description: "Sengketa perdata, kontrak, dan hubungan hukum antar individu",
    icon: Scale,
    lawyerCount: 67,
    caseCount: 189,
    averageRate: 165000,
    popularTopics: ["Kontrak", "Wanprestasi", "Ganti Rugi", "Sengketa"],
    color: "bg-blue-100 text-blue-800",
  },
  {
    id: "business",
    name: "Hukum Bisnis",
    description: "Pendirian perusahaan, kontrak bisnis, dan regulasi usaha",
    icon: Building,
    lawyerCount: 52,
    caseCount: 156,
    averageRate: 200000,
    popularTopics: ["Pendirian PT", "Kontrak Bisnis", "M&A", "Compliance"],
    color: "bg-green-100 text-green-800",
  },
  {
    id: "family",
    name: "Hukum Keluarga",
    description: "Perceraian, hak asuh anak, warisan, dan masalah keluarga",
    icon: Heart,
    lawyerCount: 38,
    caseCount: 145,
    averageRate: 150000,
    popularTopics: ["Perceraian", "Hak Asuh", "Warisan", "Adopsi"],
    color: "bg-pink-100 text-pink-800",
  },
  {
    id: "labor",
    name: "Hukum Ketenagakerjaan",
    description: "Hubungan kerja, PHK, dan hak-hak pekerja",
    icon: Users,
    lawyerCount: 29,
    caseCount: 98,
    averageRate: 140000,
    popularTopics: ["PHK", "Upah", "Kontrak Kerja", "Diskriminasi"],
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    id: "property",
    name: "Hukum Properti",
    description: "Jual beli tanah, sengketa properti, dan hukum pertanahan",
    icon: Home,
    lawyerCount: 34,
    caseCount: 87,
    averageRate: 175000,
    popularTopics: ["Jual Beli", "Sertifikat", "Sengketa Tanah", "HGB"],
    color: "bg-purple-100 text-purple-800",
  },
  {
    id: "intellectual",
    name: "Hak Kekayaan Intelektual",
    description: "Paten, merek dagang, hak cipta, dan perlindungan IP",
    icon: Briefcase,
    lawyerCount: 21,
    caseCount: 56,
    averageRate: 220000,
    popularTopics: ["Merek", "Paten", "Hak Cipta", "Desain Industri"],
    color: "bg-indigo-100 text-indigo-800",
  },
  {
    id: "international",
    name: "Hukum Internasional",
    description: "Perdagangan internasional, investasi asing, dan hukum lintas negara",
    icon: Globe,
    lawyerCount: 15,
    caseCount: 34,
    averageRate: 250000,
    popularTopics: ["Ekspor Impor", "Investasi", "Arbitrase", "Treaty"],
    color: "bg-teal-100 text-teal-800",
  },
  {
    id: "transportation",
    name: "Hukum Transportasi",
    description: "Kecelakaan lalu lintas, asuransi kendaraan, dan regulasi transportasi",
    icon: Car,
    lawyerCount: 18,
    caseCount: 67,
    averageRate: 130000,
    popularTopics: ["Kecelakaan", "Asuransi", "Tilang", "Angkutan"],
    color: "bg-orange-100 text-orange-800",
  },
  {
    id: "constitutional",
    name: "Hukum Tata Negara",
    description: "Hukum konstitusi, administrasi negara, dan kebijakan publik",
    icon: Gavel,
    lawyerCount: 12,
    caseCount: 23,
    averageRate: 190000,
    popularTopics: ["Judicial Review", "PTUN", "Kebijakan", "HAM"],
    color: "bg-gray-100 text-gray-800",
  },
  {
    id: "tax",
    name: "Hukum Pajak",
    description: "Konsultasi pajak, sengketa pajak, dan perencanaan pajak",
    icon: TrendingUp,
    lawyerCount: 26,
    caseCount: 78,
    averageRate: 185000,
    popularTopics: ["PPh", "PPN", "Sengketa Pajak", "Tax Planning"],
    color: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "banking",
    name: "Hukum Perbankan",
    description: "Kredit macet, sengketa bank, dan regulasi keuangan",
    icon: FileText,
    lawyerCount: 31,
    caseCount: 92,
    averageRate: 195000,
    popularTopics: ["Kredit Macet", "Lelang", "Fidusia", "Hipotik"],
    color: "bg-cyan-100 text-cyan-800",
  },
]

export function CategoriesGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {legalCategories.map((category) => {
        const IconComponent = category.icon
        return (
          <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${category.color}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{category.lawyerCount} advokat</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{category.caseCount} kasus</span>
                  </div>
                </div>
              </div>
              <CardDescription className="text-sm leading-relaxed">{category.description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Tarif rata-rata</span>
                <span className="font-semibold text-primary">Rp {category.averageRate.toLocaleString()}/jam</span>
              </div>

              <div className="space-y-2">
                <span className="text-sm font-medium text-muted-foreground">Topik Populer:</span>
                <div className="flex flex-wrap gap-1">
                  {category.popularTopics.map((topic, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90" size="sm">
                Lihat Advokat
              </Button>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
