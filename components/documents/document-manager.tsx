"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DocumentUpload } from "./document-upload"
import {
  FileText,
  Upload,
  Search,
  FolderOpen,
  Clock,
  Users,
  Download,
  Eye,
  Share2,
  MoreVertical,
  Star,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Document {
  id: string
  name: string
  type: string
  size: string
  uploadDate: string
  lastModified: string
  category: string
  client: string
  status: "draft" | "review" | "approved" | "archived"
  isStarred: boolean
  sharedWith: string[]
  tags: string[]
}

const mockDocuments: Document[] = [
  {
    id: "1",
    name: "Kontrak_Kerja_Sarah_Wijaya.pdf",
    type: "PDF",
    size: "2.4 MB",
    uploadDate: "2024-01-15",
    lastModified: "2024-01-15",
    category: "Kontrak",
    client: "Sarah Wijaya",
    status: "review",
    isStarred: true,
    sharedWith: ["client"],
    tags: ["Kontrak", "Ketenagakerjaan"],
  },
  {
    id: "2",
    name: "Surat_Gugatan_Perceraian.docx",
    type: "DOCX",
    size: "1.8 MB",
    uploadDate: "2024-01-14",
    lastModified: "2024-01-16",
    category: "Gugatan",
    client: "Ahmad Rizki",
    status: "draft",
    isStarred: false,
    sharedWith: [],
    tags: ["Perceraian", "Gugatan"],
  },
  {
    id: "3",
    name: "Akta_Pendirian_PT_Maju_Jaya.pdf",
    type: "PDF",
    size: "3.2 MB",
    uploadDate: "2024-01-12",
    lastModified: "2024-01-12",
    category: "Akta",
    client: "PT. Maju Jaya",
    status: "approved",
    isStarred: false,
    sharedWith: ["client", "notaris"],
    tags: ["Pendirian PT", "Akta"],
  },
  {
    id: "4",
    name: "Sertifikat_Tanah_Maria_Sari.pdf",
    type: "PDF",
    size: "1.5 MB",
    uploadDate: "2024-01-10",
    lastModified: "2024-01-10",
    category: "Sertifikat",
    client: "Maria Sari",
    status: "approved",
    isStarred: true,
    sharedWith: ["client"],
    tags: ["Properti", "Sertifikat"],
  },
  {
    id: "5",
    name: "Perjanjian_Jual_Beli_Rumah.pdf",
    type: "PDF",
    size: "2.1 MB",
    uploadDate: "2024-01-08",
    lastModified: "2024-01-09",
    category: "Perjanjian",
    client: "Budi Santoso",
    status: "archived",
    isStarred: false,
    sharedWith: ["client", "penjual"],
    tags: ["Jual Beli", "Properti"],
  },
]

export function DocumentManager() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showUpload, setShowUpload] = useState(false)

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesQuery =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || doc.status === selectedStatus
    return matchesQuery && matchesCategory && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "review":
        return "bg-blue-100 text-blue-800"
      case "approved":
        return "bg-green-100 text-green-800"
      case "archived":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "draft":
        return "Draft"
      case "review":
        return "Review"
      case "approved":
        return "Disetujui"
      case "archived":
        return "Diarsipkan"
      default:
        return status
    }
  }

  const documentStats = {
    total: mockDocuments.length,
    draft: mockDocuments.filter((d) => d.status === "draft").length,
    review: mockDocuments.filter((d) => d.status === "review").length,
    approved: mockDocuments.filter((d) => d.status === "approved").length,
    starred: mockDocuments.filter((d) => d.isStarred).length,
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dokumen</h1>
          <p className="text-muted-foreground mt-1">Kelola semua dokumen legal dan kontrak klien</p>
        </div>
        <Button onClick={() => setShowUpload(true)} className="bg-primary hover:bg-primary/90">
          <Upload className="w-4 h-4 mr-2" />
          Upload Dokumen
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{documentStats.total}</div>
            <p className="text-xs text-muted-foreground">Total Dokumen</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{documentStats.draft}</div>
            <p className="text-xs text-muted-foreground">Draft</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{documentStats.review}</div>
            <p className="text-xs text-muted-foreground">Review</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{documentStats.approved}</div>
            <p className="text-xs text-muted-foreground">Disetujui</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{documentStats.starred}</div>
            <p className="text-xs text-muted-foreground">Favorit</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Cari dokumen, klien, atau tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kategori</SelectItem>
                  <SelectItem value="Kontrak">Kontrak</SelectItem>
                  <SelectItem value="Gugatan">Gugatan</SelectItem>
                  <SelectItem value="Akta">Akta</SelectItem>
                  <SelectItem value="Sertifikat">Sertifikat</SelectItem>
                  <SelectItem value="Perjanjian">Perjanjian</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="review">Review</SelectItem>
                  <SelectItem value="approved">Disetujui</SelectItem>
                  <SelectItem value="archived">Diarsipkan</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="icon"
                onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                className="bg-transparent"
              >
                {viewMode === "grid" ? <FolderOpen className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents */}
      <div className="space-y-4">
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredDocuments.map((doc) => (
              <Card key={doc.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      {doc.isStarred && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                    </div>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <MoreVertical className="w-3 h-3" />
                    </Button>
                  </div>

                  <div className="space-y-2 mb-3">
                    <h3 className="font-medium text-sm truncate" title={doc.name}>
                      {doc.name}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{doc.type}</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="w-3 h-3" />
                      {doc.client}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {new Date(doc.lastModified).toLocaleDateString("id-ID")}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <Badge className={cn("text-xs", getStatusColor(doc.status))}>{getStatusText(doc.status)}</Badge>
                    <Badge variant="outline" className="text-xs">
                      {doc.category}
                    </Badge>
                  </div>

                  <div className="flex gap-1">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Eye className="w-3 h-3 mr-1" />
                      Lihat
                    </Button>
                    <Button variant="outline" size="sm" className="bg-transparent">
                      <Download className="w-3 h-3" />
                    </Button>
                    <Button variant="outline" size="sm" className="bg-transparent">
                      <Share2 className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {filteredDocuments.map((doc) => (
                  <div key={doc.id} className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium truncate">{doc.name}</h3>
                          {doc.isStarred && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {doc.client}
                          </span>
                          <span>{doc.size}</span>
                          <span>{new Date(doc.lastModified).toLocaleDateString("id-ID")}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge className={cn("text-xs", getStatusColor(doc.status))}>{getStatusText(doc.status)}</Badge>
                        <Badge variant="outline" className="text-xs">
                          {doc.category}
                        </Badge>
                      </div>

                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Download className="w-3 h-3" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          <Share2 className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Upload Modal */}
      {showUpload && <DocumentUpload onClose={() => setShowUpload(false)} />}
    </div>
  )
}
