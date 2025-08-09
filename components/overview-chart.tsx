"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip as RTooltip, XAxis, YAxis } from "recharts"

type Task = {
  id: string
  title: string
  status: "todo" | "in_progress" | "done"
}

export function OverviewChart() {
  const [data, setData] = useState<{ name: string; todo: number; in_progress: number; done: number }[]>([])

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/tasks", { cache: "no-store" })
      const tasks = (await res.json()) as Task[]
      const grouped = {
        Today: { todo: 0, in_progress: 0, done: 0 },
        Week: { todo: 0, in_progress: 0, done: 0 },
      }
      for (const t of tasks) {
        grouped.Today[t.status] += 1
        grouped.Week[t.status] += 1 // demo uses same set for simplicity
      }
      setData([
        { name: "Today", ...grouped.Today },
        { name: "This Week", ...grouped.Week },
      ])
    }
    load()
  }, [])

  return (
    <Card className="w-full p-2 sm:p-4">
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={18}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <RTooltip />
            <Legend />
            <Bar dataKey="todo" stackId="a" fill="hsl(220 13% 91%)" name="To do" />
            <Bar dataKey="in_progress" stackId="a" fill="hsl(160 84% 39%)" name="In progress" />
            <Bar dataKey="done" stackId="a" fill="hsl(142 71% 45%)" name="Done" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
