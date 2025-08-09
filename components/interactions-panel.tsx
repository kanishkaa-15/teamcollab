"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GlowPanel } from "@/components/glow-panel"
import { useMe } from "@/hooks/use-me"
import { MessageSquareMore } from "lucide-react"

type Interaction = {
  id: string
  author: string
  text: string
  createdAt: number
  relatedType?: "meeting" | "task" | "project"
  relatedId?: string
}

async function fetchInteractions(): Promise<Interaction[]> {
  const res = await fetch("/api/interactions", { cache: "no-store" })
  return res.json()
}

export function InteractionsPanel() {
  const { me } = useMe()
  const [text, setText] = useState("")
  const [items, setItems] = useState<Interaction[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    try {
      const data = await fetchInteractions()
      setItems(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function add() {
    if (!text.trim()) return
    await fetch("/api/interactions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text, relatedType: undefined, relatedId: undefined }),
    })
    setText("")
    await load()
  }

  return (
    <div className="space-y-3">
      <GlowPanel intensity="soft">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Log an interaction (e.g., 'Synced with design on UX changes')"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <Button
            onClick={add}
            className="bg-gradient-to-r from-emerald-600 via-violet-600 to-fuchsia-600 text-white hover:opacity-95"
          >
            Add
          </Button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          <MessageSquareMore className="mr-1 inline h-3.5 w-3.5 text-fuchsia-600" />
          Posted as <span className="font-medium text-foreground">{me?.name ?? "You"}</span>
        </p>
      </GlowPanel>

      <GlowPanel intensity="soft">
        <div className="flex items-center gap-2 text-sm font-medium">
          <MessageSquareMore className="h-4 w-4 text-fuchsia-600" />
          Interactions
        </div>
        <div className="mt-3 space-y-2">
          {loading && <div className="text-sm text-muted-foreground">Loading interactions...</div>}
          {!loading && items.length === 0 && <div className="text-sm text-muted-foreground">No interactions yet.</div>}
          {items
            .slice()
            .reverse()
            .map((it) => (
              <div
                key={it.id}
                className="rounded-md border border-white/10 bg-gradient-to-b from-muted/30 to-background p-2"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm">{it.text}</p>
                  <span className="text-xs text-muted-foreground">
                    {new Date(it.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">by {it.author}</p>
              </div>
            ))}
        </div>
      </GlowPanel>
    </div>
  )
}
