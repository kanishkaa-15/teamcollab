"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { RoleSwitcher } from "@/components/role-switcher"
import { useRole } from "@/hooks/use-role"
import {
  LayoutDashboard,
  MessageSquareMore,
  CheckIcon as Checklist,
  FolderKanban,
  Settings,
  Users,
  CalendarDays,
  Code2,
} from "lucide-react"

export function AppSidebar() {
  const { role } = useRole()
  const pathname = usePathname()

  const adminItems = [
    { title: "Overview", href: "/admin", icon: LayoutDashboard },
    { title: "Projects", href: "/admin#projects", icon: FolderKanban },
    { title: "Tasks", href: "/admin#tasks", icon: Checklist },
    { title: "Meetings", href: "/admin#meetings", icon: CalendarDays },
    { title: "Interactions", href: "/admin#interactions", icon: MessageSquareMore },
    { title: "Chat", href: "/admin#chat", icon: MessageSquareMore },
    { title: "Team", href: "/admin#team", icon: Users },
    { title: "Realtime Code", href: "/admin#code", icon: Code2 },
    { title: "Settings", href: "/admin#settings", icon: Settings },
  ]

  const userItems = [
    { title: "Home", href: "/user", icon: LayoutDashboard },
    { title: "My Tasks", href: "/user#tasks", icon: Checklist },
    { title: "Projects", href: "/user#projects", icon: FolderKanban },
    { title: "Meetings", href: "/user#meetings", icon: CalendarDays },
    { title: "Interactions", href: "/user#interactions", icon: MessageSquareMore },
    { title: "Realtime Code", href: "/user#code", icon: Code2 },
    { title: "Settings", href: "/user#settings", icon: Settings },
  ]

  const items = role === "admin" ? adminItems : userItems

  return (
    <Sidebar collapsible="icon" className="border-r bg-gradient-to-b from-emerald-50/60 via-background to-background">
      <SidebarHeader className="gap-3">
        <div className="rounded-lg bg-gradient-to-r from-emerald-500/15 via-violet-500/15 to-fuchsia-500/15 p-2">
          <div className="flex items-center justify-between rounded-md border border-white/10 bg-background/70 px-2 py-1.5 backdrop-blur">
            <span className="text-sm font-semibold tracking-tight">Workspace</span>
            <Badge variant="secondary" className="capitalize">
              {role}
            </Badge>
          </div>
        </div>
        <RoleSwitcher size="sm" />
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold tracking-wide text-foreground/70">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = pathname === item.href
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.title}
                      className={cn(
                        "group data-[active=true]:bg-gradient-to-r data-[active=true]:from-emerald-500/15 data-[active=true]:via-violet-500/15 data-[active=true]:to-fuchsia-500/15",
                      )}
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-2",
                          active ? "font-semibold text-foreground" : "text-foreground/80 hover:text-foreground",
                        )}
                      >
                        <item.icon className={cn(active ? "text-emerald-600" : "text-foreground/70")} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="rounded-md border bg-background/80 p-2 text-xs text-muted-foreground backdrop-blur">
          <p className="font-medium text-foreground">Tips</p>
          <p>Press Ctrl/Cmd + b to toggle sidebar</p>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
