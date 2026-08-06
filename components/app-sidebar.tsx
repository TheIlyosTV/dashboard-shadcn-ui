import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  CheckSquare,
  BarChart3,
  Wallet,
  UserCog,
  Settings,
  Headphones,
} from "lucide-react"

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Loyihalar", icon: FolderKanban },
  { title: "Mijozlar", icon: Users },
  { title: "Vazifalar", icon: CheckSquare },
  { title: "Hisobotlar", icon: BarChart3 },
  { title: "Moliyaviy", icon: Wallet },
  { title: "Xodimlar", icon: UserCog },
  { title: "Sozlamalar", icon: Settings },
]

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-lg">
            C
          </div>
          <div className="leading-tight">
            <h2 className="text-[15px] font-semibold">CRESTA</h2>
            <p className="text-xs opacity-60">SYSTEMS</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {menuItems.map((item) => {
                const isActive = item.title === "Dashboard"
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={isActive}
                      className="h-11 px-4 gap-3 text-[15px] font-medium rounded-lg"
                    >
                      <item.icon className="h-[18px] w-[18px]" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-3 pb-4 gap-3">
        <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
              <Headphones className="h-4 w-4 text-blue-600" />
            </div>
            <span className="text-sm font-medium">Yordam kerakmi?</span>
          </div>
          <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
            Qo'llab-quvvatlash jamoamiz yordam berishga tayyor.
          </p>
          <button className="w-full h-9 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium text-white transition-colors">
            Bog'lanish →
          </button>
        </div>

        <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-muted cursor-pointer transition-colors">
          <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-700">
            IA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Ilyosbek A.</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
