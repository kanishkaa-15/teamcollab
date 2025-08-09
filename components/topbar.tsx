"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { UserMenu } from "@/components/user-menu"
import { useRole } from "@/hooks/use-role"
import { Bell, Command } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function Topbar() {
  const { role } = useRole()
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-2 border-b bg-background/70 px-3 backdrop-blur-md md:px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="mr-1 h-5" />
      <Breadcrumb className="hidden md:block">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="capitalize">{role} dashboard</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-1 items-center justify-center md:justify-start">
        <div className="relative w-full max-w-[520px]">
          <Input
            placeholder="Search tasks, projects, messages..."
            className="h-9 rounded-md border-white/10 bg-background/80 pr-10 backdrop-blur"
            aria-label="Search"
          />
          <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
            ⌘K
          </div>
          <div className="pointer-events-none absolute inset-x-0 -bottom-2 h-px bg-gradient-to-r from-emerald-500/40 via-violet-500/40 to-fuchsia-500/40" />
        </div>
      </div>
      <Button variant="ghost" size="icon" aria-label="Command palette" className="hover:text-emerald-600">
        <Command className="h-5 w-5" />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Notifications" className="hover:text-violet-600">
        <Bell className="h-5 w-5" />
      </Button>

      <UserMenu />
    </header>
  )
}
