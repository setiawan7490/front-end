import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Phone, Mail, Calendar, Star, Award, Users, MessageCircle } from "lucide-react"

export function ProfileHeader() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Avatar and Basic Info */}
          <div className="flex flex-col items-center md:items-start">
            <Avatar className="w-24 h-24 mb-4">
              <AvatarImage src="/placeholder.svg?height=96&width=96" />
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">YB</AvatarFallback>
            </Avatar>
            <Button variant="outline" size="sm">
              Ubah Foto
            </Button>
          </div>

          {/* Profile Details */}
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold mb-2">Yanto Bushi, S.H., M.H.</h1>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge className="bg-primary text-primary-foreground">Advokat Senior</Badge>
                  <Badge variant="outline">Hukum Pidana</Badge>
                  <Badge variant="outline">Hukum Perdata</Badge>
                  <Badge variant="outline">Hukum Bisnis</Badge>
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary/90">Edit Profile</Button>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                yantb.doe@legalhub.com
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                +62 812-3456-7890
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                Jakarta, Indonesia
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                Bergabung sejak Januari 2020
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="font-bold text-lg">4.9</span>
                </div>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <span className="font-bold text-lg">247</span>
                </div>
                <p className="text-xs text-muted-foreground">Konsultasi</p>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span className="font-bold text-lg">89</span>
                </div>
                <p className="text-xs text-muted-foreground">Klien</p>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Award className="w-4 h-4 text-purple-500" />
                  <span className="font-bold text-lg">15</span>
                </div>
                <p className="text-xs text-muted-foreground">Tahun</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
