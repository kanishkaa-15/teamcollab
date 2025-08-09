import { Activity, CheckCircle2, FolderKanban, Users2 } from "lucide-react"
import { GlowPanel } from "@/components/glow-panel"

type Counts = { projects: number; tasks: number; users: number; messages: number }

export function MetricsGrid({ counts = { projects: 0, tasks: 0, users: 0, messages: 0 } }: { counts?: Counts }) {
  const data = [
    { label: "Projects", value: counts.projects, icon: FolderKanban, accent: "bg-emerald-500" },
    { label: "Tasks", value: counts.tasks, icon: CheckCircle2, accent: "bg-violet-500" },
    { label: "Team", value: counts.users, icon: Users2, accent: "bg-amber-500" },
    { label: "Messages", value: counts.messages, icon: Activity, accent: "bg-fuchsia-500" },
  ]
  return (
    <div className="grid gap-4 lg:grid-cols-4">
      {data.map((d) => (
        <GlowPanel key={d.label} className="transition-all hover:scale-[1.01]" intensity="soft">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-foreground/80">{d.label}</p>
              <div className="mt-1 text-3xl font-bold tracking-tight">{d.value}</div>
              <p className="mt-1 text-xs text-emerald-700/90 dark:text-emerald-400/90">Up this week</p>
            </div>
            <div className={`rounded-md p-2 text-white shadow ${d.accent}`}>
              <d.icon className="h-5 w-5" />
            </div>
          </div>
        </GlowPanel>
      ))}
    </div>
  )
}
