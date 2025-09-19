import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Video, MessageCircle, Plus, ChevronLeft, ChevronRight } from "lucide-react"

const getUserRole = (): "lawyer" | "client" => {
  return "lawyer" // This would come from your auth system
}

export default function CalendarPage() {
  const userRole = getUserRole()

  const todaySchedule = [
    {
      id: 1,
      time: "09:00",
      duration: "1 jam",
      client: "Maria Sari",
      type: "Video Call",
      case: "Konsultasi Warisan",
      status: "confirmed",
    },
    {
      id: 2,
      time: "11:00",
      duration: "30 menit",
      client: "PT. Maju Sejahtera",
      type: "Phone Call",
      case: "Review Kontrak",
      status: "pending",
    },
    {
      id: 3,
      time: "14:00",
      duration: "2 jam",
      client: "CV. Berkah Jaya",
      type: "Meeting",
      case: "Mediasi Sengketa",
      status: "confirmed",
    },
    {
      id: 4,
      time: "16:30",
      duration: "45 menit",
      client: "Budi Santoso",
      type: "Chat",
      case: "Follow-up Kasus Pidana",
      status: "confirmed",
    },
  ]

  const upcomingWeek = [
    { date: "15 Des", day: "Sen", appointments: 3 },
    { date: "16 Des", day: "Sel", appointments: 5 },
    { date: "17 Des", day: "Rab", appointments: 2 },
    { date: "18 Des", day: "Kam", appointments: 4 },
    { date: "19 Des", day: "Jum", appointments: 1 },
    { date: "20 Des", day: "Sab", appointments: 0 },
    { date: "21 Des", day: "Min", appointments: 0 },
  ]

  return (
    <MainLayout userRole={userRole}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Kalender</h1>
            <p className="text-muted-foreground mt-1">Kelola jadwal konsultasi dan meeting</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Jadwal Baru
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Jadwal Hari Ini
                </CardTitle>
                <CardDescription>Senin, 15 Desember 2024</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {todaySchedule.map((schedule) => (
                  <div key={schedule.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{schedule.time}</div>
                      <div className="text-xs text-muted-foreground">{schedule.duration}</div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{schedule.client}</h3>
                        <Badge variant={schedule.status === "confirmed" ? "default" : "secondary"} className="text-xs">
                          {schedule.status === "confirmed" ? "Dikonfirmasi" : "Menunggu"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{schedule.case}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        {schedule.type === "Video Call" && <Video className="w-3 h-3" />}
                        {schedule.type === "Phone Call" && <Clock className="w-3 h-3" />}
                        {schedule.type === "Chat" && <MessageCircle className="w-3 h-3" />}
                        {schedule.type === "Meeting" && <Calendar className="w-3 h-3" />}
                        <span>{schedule.type}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        Join
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Weekly Overview */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Minggu Ini</CardTitle>
                  <div className="flex gap-1">
                    <Button variant="outline" size="sm">
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingWeek.map((day, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <div className="text-sm font-medium">{day.day}</div>
                        <div className="text-xs text-muted-foreground">{day.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{day.appointments}</span>
                      <div
                        className="w-2 h-2 rounded-full bg-primary"
                        style={{ opacity: day.appointments > 0 ? 1 : 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Statistik Minggu Ini</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Total Appointment</span>
                    <span className="font-medium">15</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Video Call</span>
                    <span className="font-medium">8</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Meeting</span>
                    <span className="font-medium">4</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Phone Call</span>
                    <span className="font-medium">3</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
