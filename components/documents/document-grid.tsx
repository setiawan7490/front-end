"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye, Share2, MoreVertical, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface Document {
  id: string
  name: string
  type: string
  size: string
  category: string
  status: "draft" | "review" | "approved" | "archived"
  isStarred: boolean
}

interface DocumentGridProps {
  documents: Document[]
}

export function DocumentGrid({ documents }: DocumentGridProps) {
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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {documents.map((doc) => (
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
  )
}
