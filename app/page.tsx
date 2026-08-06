import {
  FolderKanban,
  Users,
  CheckSquare,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Circle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const stats = [
  {
    title: "Jami loyihalar",
    value: "24",
    change: "+3",
    trend: "up",
    icon: FolderKanban,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Faol mijozlar",
    value: "138",
    change: "+12",
    trend: "up",
    icon: Users,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Ochiq vazifalar",
    value: "57",
    change: "-5",
    trend: "down",
    icon: CheckSquare,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    title: "Oylik daromad",
    value: "42.5M",
    change: "+8.2%",
    trend: "up",
    icon: TrendingUp,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
]

const recentProjects = [
  { name: "Cresta AI Platform", client: "Cresta Systems", status: "faol", progress: 72, deadline: "15 Sen" },
  { name: "E-commerce Portal", client: "Texnomart", status: "faol", progress: 45, deadline: "30 Sen" },
  { name: "CRM System", client: "Hamkorbank", status: "kutish", progress: 18, deadline: "10 Okt" },
  { name: "Mobile App Redesign", client: "Payme", status: "yakunlandi", progress: 100, deadline: "01 Avg" },
  { name: "Analytics Dashboard", client: "Ucell", status: "faol", progress: 61, deadline: "22 Sen" },
]

const recentActivity = [
  { action: "Yangi vazifa qo'shildi", project: "Cresta AI Platform", time: "5 daqiqa oldin" },
  { action: "Mijoz tasdiqladi", project: "E-commerce Portal", time: "1 soat oldin" },
  { action: "Loyiha yakunlandi", project: "Mobile App Redesign", time: "3 soat oldin" },
  { action: "Yangi izoh", project: "CRM System", time: "Kecha" },
  { action: "Fayl yuklandi", project: "Analytics Dashboard", time: "Kecha" },
]

const statusColor: Record<string, string> = {
  faol: "bg-emerald-100 text-emerald-700",
  kutish: "bg-amber-100 text-amber-700",
  yakunlandi: "bg-slate-100 text-slate-600",
}

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Xush kelibsiz! Barcha statistikalar shu yerda.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <ArrowDownRight className="h-3.5 w-3.5 text-red-500" />
                    )}
                    <span className={`text-xs font-medium ${stat.trend === "up" ? "text-emerald-600" : "text-red-500"}`}>
                      {stat.change} bu oy
                    </span>
                  </div>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Projects */}
        <Card className="lg:col-span-2">
          <CardHeader className="px-5 pt-5 pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">So'nggi loyihalar</CardTitle>
              <button className="text-xs text-blue-600 hover:underline">Barchasini ko'rish →</button>
            </div>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="space-y-3">
              {recentProjects.map((project) => (
                <div key={project.name} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                    {project.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">{project.name}</p>
                      <span className={`ml-2 shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${statusColor[project.status]}`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-100">
                        <div
                          className="h-1.5 rounded-full bg-blue-500"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0">{project.progress}%</span>
                    </div>
                  </div>
                  <div className="shrink-0 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {project.deadline}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity */}
        <Card>
          <CardHeader className="px-5 pt-5 pb-3">
            <CardTitle className="text-base font-semibold">So'nggi faollik</CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <Circle className="mt-1 h-2 w-2 shrink-0 fill-blue-500 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium leading-tight">{item.action}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.project}</p>
                    <p className="text-xs text-muted-foreground/60 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
