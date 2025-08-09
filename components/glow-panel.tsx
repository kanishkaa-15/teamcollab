import type React from "react"
import { cn } from "@/lib/utils"

type Props = {
  children: React.ReactNode
  className?: string
  intensity?: "soft" | "bold"
}

export function GlowPanel({ children, className, intensity = "soft" }: Props) {
  const gradient =
    intensity === "bold"
      ? "from-emerald-500/50 via-violet-500/50 to-fuchsia-500/50"
      : "from-emerald-500/25 via-violet-500/25 to-fuchsia-500/25"

  return (
    <div className={cn("relative rounded-xl p-[1px] shadow-sm", className)}>
      <div className={cn("absolute inset-0 -z-10 rounded-xl bg-gradient-to-r", gradient)} />
      <div className="rounded-[11px] border border-white/5 bg-background/80 p-3 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        {children}
      </div>
    </div>
  )
}
