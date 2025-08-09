import type React from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Topbar } from "@/components/topbar"
import { BrandShell } from "@/components/brand-shell"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider defaultOpen>
      <AppSidebar />
      <SidebarInset>
        <BrandShell>
          <Topbar />
          <div className="p-4 md:p-6">{children}</div>
        </BrandShell>
      </SidebarInset>
    </SidebarProvider>
  )
}
