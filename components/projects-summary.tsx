import { getProjects } from "@/lib/mock-db"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { GlowPanel } from "@/components/glow-panel"

export async function ProjectsSummary({ compact = false }: { compact?: boolean }) {
  const projects = await getProjects()
  if (!projects.length) {
    return <div className="text-sm text-muted-foreground">No projects yet.</div>
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {projects.map((p) => {
        const percent = Math.min(100, Math.max(10, p.tasksCount * 12)) // demo progress
        return (
          <GlowPanel key={p.id} className="transition-all hover:scale-[1.01]" intensity="soft">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold tracking-tight">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.description}</p>
              </div>
              <Badge variant="secondary" className="capitalize">
                {p.status}
              </Badge>
            </div>

            {!compact && (
              <>
                <div className="mt-3 h-2 w-full rounded-full bg-muted/60">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-emerald-500 via-violet-500 to-fuchsia-500 transition-[width]"
                    style={{ width: `${percent}%` }}
                    aria-label="Project progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percent}
                    role="progressbar"
                  />
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                  <div>
                    <span className="font-medium text-foreground">{p.tasksCount}</span> tasks
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-foreground">{p.members.length}</span> members
                    <div className="ml-1 -space-x-2">
                      {p.members.slice(0, 3).map((m) => (
                        <Avatar key={m} className="inline-flex h-5 w-5 border">
                          <AvatarFallback className="text-[10px]">{m.slice(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>
                  <div>Updated {new Date(p.updatedAt).toLocaleDateString()}</div>
                </div>
              </>
            )}
          </GlowPanel>
        )
      })}
    </div>
  )
}

export function ProjectsSummaryFallback() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-24 animate-pulse rounded-md border bg-muted/30" />
      ))}
    </div>
  )
}
