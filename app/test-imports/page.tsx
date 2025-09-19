"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Download, Eye, Send, MoreVertical } from "lucide-react"
import { cn } from "@/lib/utils"

export default function TestImportsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-blue-900">Test Import Components</h1>
        <Badge variant="secondary">Testing</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Component Testing</CardTitle>
          <CardDescription>Testing all imported components to ensure they work correctly</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Input */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>

          {/* Select Component */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="contract">Contract</SelectItem>
                <SelectItem value="legal-opinion">Legal Opinion</SelectItem>
                <SelectItem value="court-filing">Court Filing</SelectItem>
                <SelectItem value="correspondence">Correspondence</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex space-x-2">
            <Button variant="default">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="secondary">
              <Send className="h-4 w-4 mr-2" />
              Send
            </Button>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>

          {/* Badges */}
          <div className="flex space-x-2">
            <Badge variant="default">Active</Badge>
            <Badge variant="secondary">Pending</Badge>
            <Badge variant="destructive">Urgent</Badge>
            <Badge variant="outline">Draft</Badge>
          </div>

          {/* Test cn utility */}
          <div className={cn("p-4 rounded-lg", "bg-blue-50 border border-blue-200")}>
            <p className="text-blue-800">This div uses the cn utility function to combine classes.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Import Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="font-semibold">Successfully Imported:</h3>
              <ul className="text-sm space-y-1">
                <li>✅ Card components</li>
                <li>✅ Button component</li>
                <li>✅ Input component</li>
                <li>✅ Badge component</li>
                <li>✅ Select components</li>
                <li>✅ Lucide icons</li>
                <li>✅ cn utility function</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Current Values:</h3>
              <ul className="text-sm space-y-1">
                <li>Search Query: {searchQuery || "Empty"}</li>
                <li>Selected Category: {selectedCategory || "None"}</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
