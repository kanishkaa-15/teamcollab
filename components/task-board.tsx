"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useRole } from "@/hooks/use-role"
import { Calendar, Tag } from "lucide-react"
import { GlowPanel } from "@/components/glow-panel"

type Task = {
  id: string
  title: string
  description?: string
  status: "todo" | "in_progress" | "done"
  assignee?: string
}

async function fetchTasks(): Promise<Task[]> {
  const res = await fetch("/api/tasks", { cache: "no-store" })
  return res.json()
}

export function TaskBoard({ filterByAssignee }: { filterByAssignee?: "me" | "all" }) {
  const { role } = useRole()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const me = role === "admin" ? "Admin" : "User"

  async function load() {
    setLoading(true)
    try {
      const data = await fetchTasks()
      setTasks(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    const id = setInterval(load, 5000)
    return () => clearInterval(id)
  }, [])

  async function addTask() {
    if (!title.trim()) return
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title, description, assignee: me }),
    })
    setTitle("")
    setDescription("")
    await load()
  }

  async function updateStatus(id: string, status: Task["status"]) {
    await fetch("/api/tasks", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, status }),
    })
    await load()
  }

  const filtered = useMemo(() => {
    if (filterByAssignee === "me") return tasks.filter((t) => t.assignee === me)
    return tasks
  }, [tasks, filterByAssignee, me])

  const groups = {
    todo: filtered.filter((t) => t.status === "todo"),
    in_progress: filtered.filter((t) => t.status === "in_progress"),
    done: filtered.filter((t) => t.status === "done"),
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <GlowPanel className="lg:col-span-3" intensity="soft">
        <div className="grid gap-2 md:grid-cols-5">
          <Input
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="md:col-span-2"
            aria-label="Task title"
          />
          <Textarea
            placeholder="Task description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="md:col-span-2 h-9"
            aria-label="Task description"
          />
          <Button
            onClick={addTask}
            className="md:col-span-1 bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 text-white shadow hover:opacity-95"
          >
            Add Task
          </Button>
        </div>
        <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <Tag className="h-3.5 w-3.5" />
          New tasks will be assigned to: <span className="font-medium text-foreground">{me}</span>
        </p>
      </GlowPanel>

      {(["todo", "in_progress", "done"] as const).map((col) => (
        <GlowPanel key={col} intensity="soft">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold capitalize">
              {col.replace("_", " ")} <Badge variant="secondary">{groups[col].length}</Badge>
            </h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              Sprint
            </div>
          </div>
          <div className="mt-3 space-y-3">
            {loading && <div className="text-sm text-muted-foreground">Loading tasks...</div>}
            {!loading && groups[col].length === 0 && <div className="text-sm text-muted-foreground">No tasks.</div>}
            {groups[col].map((t) => (
              <div
                key={t.id}
                className="rounded-md border border-white/10 bg-gradient-to-b from-muted/30 to-background p-2 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium">{t.title}</p>
                  <Select defaultValue={t.status} onValueChange={(v: Task["status"]) => updateStatus(t.id, v)}>
                    <SelectTrigger className="h-8 w-[148px] border-white/15">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To do</SelectItem>
                      <SelectItem value="in_progress">In progress</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {t.description ? <p className="mt-1 text-sm text-muted-foreground">{t.description}</p> : null}
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <p>
                    Assignee: <span className="font-medium text-foreground">{t.assignee ?? "Unassigned"}</span>
                  </p>
                  <div className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-background/60 px-1.5 py-0.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>Active</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlowPanel>
      ))}
    </div>
  )
}
